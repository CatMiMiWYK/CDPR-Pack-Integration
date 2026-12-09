# 主菜单与窗口

主菜单由 FancyMenu 布局驱动，窗口标题同时受 FancyMenu 与 KubeJS 控制。改完必须重启客户端，`/reload` 不会重载主菜单。

## 文件位置

| 文件 | 作用 |
| --- | --- |
| `config/fancymenu/customization/create.txt` | 标题界面布局（内部 identifier 是 `title_screen`），人物、按钮、背景轮播都在这里 |
| `config/fancymenu/customization/sever.txt` | 多人游戏界面布局 |
| `config/fancymenu/options.txt` | `S:custom_window_title`，窗口标题 |
| `kubejs/config/client.json` | `"window_title"`，客户端启动时设置窗口标题 |
| `config/fancymenu/slideshows/create_delight/` | 背景轮播图与配置 |

`create.txt` 是 FancyMenu 自有格式，不是标准 JSON。改完至少检查花括号是否成对；元素 `instance_identifier` 必须唯一。

## 人物元素

仓库里目前是旧版 `player_entity_v2` 元素，字段较少：

```text
element {
  playername = AzureCrab
  skin_source = AzureCrab
  showname = true
  element_type = player_entity_v2
  x = -43
  y = 0
}
```

测试实例升级到新版 FancyMenu 后，元素类型会变成 `fancymenu_customization_player_entity`，并多出 `advanced_posx` / `advanced_posy`。两种格式不要在同一份布局里混用。

新版布局的人物不是用 `x` / `y` 排的，而是用退出按钮宽度做步进：

```text
advanced_posx = {"placeholder":"calc","values":{"expression":"{"placeholder":"guiwidth"}-{"placeholder":"elementposx","values":{"id":"mc_titlescreen_quit_button"}}*4","decimal":"true"}}
advanced_posy = 158
```

`*N` 越大越往左，当前实例的分配是：

| 人物 | N | 备注 |
| --- | --- | --- |
| AzureCrab | 1 | 最右 |
| SSWTLZZ | 2 | |
| hk11238981 | 3 | |
| White_LXB | 4 | |
| JSI | 5 | 最左，第五个 |

复制人物时最容易踩的坑：`advanced_posx` 的 `*N` 没改。两个元素步进相同就会完全重合，两套皮肤 z-fighting，看起来像“皮肤乱码/花屏”，名牌也会叠成一团。正确做法是把新元素的 `*N` 加一，并给一个新的 `instance_identifier`；`x` / `y` 在新版里会被 `advanced_posx` / `advanced_posy` 覆盖，改了不起作用。

新增人物的检查清单：

1. 复制一个完整的 `element { ... }` 块，不要只复制字段。
2. 改 `playername`、`skin_source`，确认该账号有有效皮肤；没有皮肤会显示 Steve。
3. `instance_identifier` 换成新的 UUID + 时间戳，不能与现有元素重复。
4. `advanced_posx` 的步进数改成下一个空位，`advanced_posy` 保持同一基线。
5. 保持 `showname = true`、`scale = 30`、`anchor_point = bottom-centered`，与同排人物一致。
6. 重启客户端看位置；重叠就继续加大步进，不要靠改 `x`。

## 窗口标题

两处都设成同一个值，避免谁覆盖谁：

```text
# config/fancymenu/options.txt
S:custom_window_title = 'Create-Delight-Rebirth-Community';
```

```json
// kubejs/config/client.json
"window_title": "Create-Delight-Rebirth-Community"
```

两处都为空时，窗口显示的是启动器实例名（例如 `Create-Delight-Project-Rebirth-Community-Vv`），不是整合包名。任务管理器里的进程仍是 `javaw.exe`，改标题不会改进程名。

发布前用 `set-version` 时，如果标题里带版本段，记得同步改这两处；当前社区版标题不带版本号。
