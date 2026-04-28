// Flipbook - 本地思维导图编辑器
class MindMap {
    constructor(containerId, data) {
        this.container = d3.select(`#${containerId}`);
        this.data = data;
        this.width = this.container.node().getBoundingClientRect().width;
        this.height = this.container.node().getBoundingClientRect().height;

        this.margin = { top: 20, right: 90, bottom: 30, left: 90 };
        this.duration = 500;
        this.i = 0;  // 节点ID计数器

        // 检测移动设备
        this.isMobile = this.detectMobile();

        // 移动端长按相关
        this.longPressTimer = null;
        this.longPressDuration = 600; // 长按600ms触发
        this.selectedNode = null;

        this.init();
    }

    // 检测是否是移动设备
    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               window.innerWidth <= 768;
    }

    init() {
        // 创建SVG容器
        this.svg = this.container.append('svg')
            .attr('width', '100%')
            .attr('height', '100%')
            .call(d3.zoom().on('zoom', (event) => {
                this.g.attr('transform', event.transform);
            }));

        this.g = this.svg.append('g')
            .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

        // 创建树布局
        this.treemap = d3.tree()
            .size([this.height - this.margin.top - this.margin.bottom,
                  this.width - this.margin.left - this.margin.right]);

        // 初始化数据
        this.root = d3.hierarchy(this.data, d => d.children);
        this.root.x0 = this.height / 2;
        this.root.y0 = 0;

        // 默认展开前两层
        this.root.children.forEach(this.collapse.bind(this));

        // 始终创建移动端操作菜单（用于测试和兼容性）
        this.createMobileMenu();

        // 绑定事件
        this.setupEventListeners();

        // 初始渲染
        this.update(this.root);
    }

    // 创建移动端操作菜单
    createMobileMenu() {
        const menu = d3.select('body').append('div')
            .attr('id', 'mobile-menu')
            .attr('class', 'mobile-menu')
            .style('display', 'none');

        menu.append('div')
            .attr('class', 'mobile-menu-header')
            .text('节点操作');

        const buttonContainer = menu.append('div')
            .attr('class', 'mobile-menu-buttons');

        buttonContainer.append('button')
            .attr('class', 'mobile-menu-btn')
            .attr('id', 'mobile-edit')
            .text('✏️ 编辑');

        buttonContainer.append('button')
            .attr('class', 'mobile-menu-btn')
            .attr('id', 'mobile-add')
            .text('➕ 添加子节点');

        buttonContainer.append('button')
            .attr('class', 'mobile-menu-btn')
            .attr('id', 'mobile-delete')
            .text('❌ 删除节点');

        buttonContainer.append('button')
            .attr('class', 'mobile-menu-btn mobile-menu-cancel')
            .attr('id', 'mobile-cancel')
            .text('取消');

        // 添加遮罩层
        const overlay = d3.select('body').append('div')
            .attr('id', 'menu-overlay')
            .attr('class', 'menu-overlay')
            .style('display', 'none')
            .on('click', () => this.hideMobileMenu());

        // 绑定菜单按钮事件
        document.getElementById('mobile-edit').addEventListener('click', () => {
            if (this.selectedNode) {
                this.editNode(this.selectedNode);
                this.hideMobileMenu();
            }
        });

        document.getElementById('mobile-add').addEventListener('click', () => {
            if (this.selectedNode) {
                this.addChild(this.selectedNode);
                this.hideMobileMenu();
            }
        });

        document.getElementById('mobile-delete').addEventListener('click', () => {
            if (this.selectedNode) {
                this.deleteNode(this.selectedNode);
                this.hideMobileMenu();
            }
        });

        document.getElementById('mobile-cancel').addEventListener('click', () => {
            this.hideMobileMenu();
        });
    }

    // 显示移动端菜单
    showMobileMenu(d) {
        this.selectedNode = d;
        d3.select('#mobile-menu').style('display', 'block');
        d3.select('#menu-overlay').style('display', 'block');
    }

    // 隐藏移动端菜单
    hideMobileMenu() {
        this.selectedNode = null;
        d3.select('#mobile-menu').style('display', 'none');
        d3.select('#menu-overlay').style('display', 'none');
    }

    // 折叠节点
    collapse(d) {
        if (d.children) {
            d._children = d.children;
            d._children.forEach(child => this.collapse(child));
            d.children = null;
        }
    }

    // 展开节点
    expand(d) {
        // 如果节点有被折叠的子节点，先展开它们
        if (d._children) {
            d.children = d._children;
            d._children = null;
        }
        // 递归展开所有子节点
        if (d.children) {
            d.children.forEach(child => this.expand(child));
        }
    }

    // 切换节点展开/折叠
    toggle(d) {
        if (d.children) {
            d._children = d.children;
            d.children = null;
        } else {
            d.children = d._children;
            d._children = null;
        }
        this.update(d);
    }

    // 点击节点
    click(event, d) {
        if (event.shiftKey) {
            // Shift + 点击：添加子节点
            this.addChild(d);
        } else if (event.altKey) {
            // Alt + 点击：删除节点
            this.deleteNode(d);
        } else {
            // 普通点击：展开/折叠
            this.toggle(d);
        }
    }

    // 长按开始
    longPressStart(event, d) {
        // 清除之前的定时器
        if (this.longPressTimer) {
            clearTimeout(this.longPressTimer);
        }

        // 设置长按定时器
        this.longPressTimer = setTimeout(() => {
            this.showMobileMenu(d);
            // 震动反馈（如果设备支持）
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        }, this.longPressDuration);
    }

    // 长按取消
    longPressCancel() {
        if (this.longPressTimer) {
            clearTimeout(this.longPressTimer);
            this.longPressTimer = null;
        }
    }

    // 双击编辑节点名称
    doubleClick(event, d) {
        this.editNode(d);
    }

    // 编辑节点
    editNode(d) {
        const newName = prompt('编辑节点名称:', d.data.name);
        if (newName && newName.trim()) {
            d.data.name = newName.trim();
            this.update(d);
        }
    }

    // 添加子节点
    addChild(d) {
        const childName = prompt('输入新节点名称:');
        if (childName && childName.trim()) {
            const newChild = { name: childName.trim(), children: [] };

            // 确保数据层有 children 数组
            if (!d.data.children) {
                d.data.children = [];
            }
            d.data.children.push(newChild);

            // 确保视图层有 children（如果节点是折叠的，先展开它）
            if (d._children) {
                d.children = d._children;
                d._children = null;
            }

            // 重新构建 hierarchy 以更新层级结构
            this.root = d3.hierarchy(this.data, node => node.children);
            this.root.x0 = this.height / 2;
            this.root.y0 = 0;

            // 重新初始化计数器以避免ID冲突
            this.i = 0;
            const allNodes = this.root.descendants();
            allNodes.forEach(node => {
                node.id = ++this.i;
            });

            // 更新视图
            this.update(this.root);
        }
    }

    // 删除节点（根节点不能删除）
    deleteNode(d) {
        if (d === this.root) {
            alert('根节点不能删除！');
            return;
        }

        if (confirm(`确定要删除 "${d.data.name}" 及其所有子节点吗？`)) {
            const parent = d.parent;
            if (parent.data.children) {
                const index = parent.data.children.indexOf(d.data);
                if (index > -1) {
                    parent.data.children.splice(index, 1);
                }
            }

            // 重新构建 hierarchy 以更新层级结构
            this.root = d3.hierarchy(this.data, node => node.children);
            this.root.x0 = this.height / 2;
            this.root.y0 = 0;

            // 重新初始化计数器以避免ID冲突
            this.i = 0;
            const allNodes = this.root.descendants();
            allNodes.forEach(node => {
                node.id = ++this.i;
            });

            // 更新视图
            this.update(this.root);
        }
    }

    // 更新视图
    update(source) {
        // 计算新布局
        const treeData = this.treemap(this.root);
        const nodes = treeData.descendants();
        const links = treeData.links();

        // 节点间距
        nodes.forEach(d => { d.y = d.depth * 180; });

        // 节点
        const node = this.g.selectAll('g.node')
            .data(nodes, d => d.id || (d.id = ++this.i));

        // 新增节点
        const nodeEnter = node.enter().append('g')
            .attr('class', d => 'node ' + (d.children || d._children ? '' : 'leaf'))
            .attr('transform', d => `translate(${source.y0},${source.x0})`)
            .on('click', this.click.bind(this))
            .on('dblclick', this.doubleClick.bind(this));

        nodeEnter.append('circle')
            .attr('r', 1e-6)
            .style('fill', d => d._children ? '#764ba2' : '#fff');

        nodeEnter.append('text')
            .attr('dy', '.35em')
            .attr('x', d => d.children || d._children ? -13 : 13)
            .attr('text-anchor', d => d.children || d._children ? 'end' : 'start')
            .text(d => d.data.name)
            .style('fill-opacity', 1e-6);

        // 合并所有节点
        const allNodes = node.merge(nodeEnter);

        // 绑定触摸事件到所有节点（包括新节点和现有节点）
        allNodes
            .on('touchstart', (event, d) => {
                console.log('Touch start on node:', d.data.name);
                event.preventDefault(); // 防止默认触摸行为
                this.longPressStart(event, d);
            })
            .on('touchend', (event, d) => {
                console.log('Touch end on node:', d.data.name, 'selectedNode:', this.selectedNode ? this.selectedNode.data.name : null);
                event.preventDefault();
                this.longPressCancel();
                // 如果没有触发长按，则执行点击操作
                if (!this.selectedNode) {
                    this.click(event, d);
                }
            })
            .on('touchmove', () => {
                this.longPressCancel();
            });

        // 更新节点
        const nodeUpdate = allNodes.transition()
            .duration(this.duration)
            .attr('transform', d => `translate(${d.y},${d.x})`);

        nodeUpdate.select('circle')
            .attr('r', 8)
            .style('fill', d => d._children ? '#764ba2' : (d.children ? '#fff' : '#667eea'));

        nodeUpdate.select('text')
            .style('fill-opacity', 1);

        // 移除节点
        const nodeExit = node.exit().transition()
            .duration(this.duration)
            .attr('transform', d => `translate(${source.y},${source.x})`)
            .remove();

        nodeExit.select('circle')
            .attr('r', 1e-6);

        nodeExit.select('text')
            .style('fill-opacity', 1e-6);

        // 连线
        const link = this.g.selectAll('path.link')
            .data(links, d => d.target.id);

        // 新增连线
        const linkEnter = link.enter().insert('path', 'g')
            .attr('class', 'link')
            .attr('d', d => {
                const o = { x: source.x0, y: source.y0 };
                return this.diagonal(o, o);
            });

        // 更新连线
        const linkUpdate = link.merge(linkEnter).transition()
            .duration(this.duration)
            .attr('d', d => this.diagonal(d.source, d.target));

        // 移除连线
        link.exit().transition()
            .duration(this.duration)
            .attr('d', d => {
                const o = { x: source.x, y: source.y };
                return this.diagonal(o, o);
            })
            .remove();

        // 保存旧位置
        nodes.forEach(d => {
            d.x0 = d.x;
            d.y0 = d.y;
        });
    }

    // 绘制贝塞尔曲线
    diagonal(s, d) {
        return `M ${s.y} ${s.x}
                C ${(s.y + d.y) / 2} ${s.x},
                  ${(s.y + d.y) / 2} ${d.x},
                  ${d.y} ${d.x}`;
    }

    // 全部展开
    expandAll() {
        this.expand(this.root);
        this.update(this.root);
    }

    // 全部收起
    collapseAll() {
        this.root.children.forEach(d => {
            this.collapseRecursive(d);
        });
        this.update(this.root);
    }

    collapseRecursive(d) {
        if (d.children) {
            d.children.forEach(this.collapseRecursive.bind(this));
            d._children = d.children;
            d.children = null;
        }
    }

    // 导出JSON
    exportJson() {
        const jsonStr = JSON.stringify(this.data, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'mindmap.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    // 导入JSON
    importJson(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                this.data = data;
                this.root = d3.hierarchy(this.data, d => d.children);
                this.root.x0 = this.height / 2;
                this.root.y0 = 0;
                this.root.children.forEach(this.collapse.bind(this));
                this.g.selectAll('*').remove();
                this.update(this.root);
                alert('导入成功！');
            } catch (error) {
                alert('导入失败：无效的JSON文件');
            }
        };
        reader.readAsText(file);
    }

    // 设置事件监听
    setupEventListeners() {
        document.getElementById('expandAll').addEventListener('click', () => this.expandAll());
        document.getElementById('collapseAll').addEventListener('click', () => this.collapseAll());
        document.getElementById('exportJson').addEventListener('click', () => this.exportJson());
        document.getElementById('importJson').addEventListener('click', () => {
            document.getElementById('fileInput').click();
        });
        document.getElementById('fileInput').addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.importJson(e.target.files[0]);
                e.target.value = '';
            }
        });
    }
}

// 初始化
let mindmap;

// 内置数据（读书笔记思维导图）
const readingNotesData = {
  "name": "读书笔记：高级决策与底层逻辑",
  "children": [
    {
      "name": "博弈论",
      "children": [
        {
          "name": "核心要素",
          "children": [
            { "name": "参与者" },
            { "name": "策略" },
            { "name": "收益" },
            { "name": "信息" }
          ]
        },
        {
          "name": "经典模型",
          "children": [
            { "name": "囚徒困境（合作）" },
            { "name": "信息博弈（信号释放）" },
            { "name": "重复博弈（长期信任）" },
            { "name": "零和博弈 vs 正和博弈" },
            { "name": "智猪博弈（跟随策略）" },
            { "name": "斗鸡博弈（冲突控制）" }
          ]
        }
      ]
    },
    {
      "name": "数学底层逻辑",
      "children": [
        {
          "name": "概率与成功",
          "children": [
            { "name": "基础成功率" },
            { "name": "尝试次数" },
            { "name": "赛马机制" }
          ]
        },
        {
          "name": "数学思维",
          "children": [
            { "name": "数字化（Excel/财务报表）" },
            { "name": "笛卡尔坐标系（五维思考）" },
            { "name": "指数增长（复利）" },
            { "name": "方差与标准差" },
            { "name": "贝叶斯概率" }
          ]
        }
      ]
    },
    {
      "name": "认知心理学（思考快与慢）",
      "children": [
        {
          "name": "双系统模型",
          "children": [
            { "name": "系统一：快速/直觉" },
            { "name": "系统二：缓慢/理性" }
          ]
        },
        {
          "name": "认知陷阱",
          "children": [
            { "name": "所见即所得（信息盲区）" },
            { "name": "锚定效应" },
            { "name": "损失厌恶" },
            { "name": "峰终定律（记忆偏差）" }
          ]
        },
        {
          "name": "决策改善工具",
          "children": [
            { "name": "事前验尸" },
            { "name": "外部视角（统计参考）" }
          ]
        }
      ]
    },
    {
      "name": "实际应用",
      "children": [
        {
          "name": "职场",
          "children": [
            { "name": "薪资谈判" },
            { "name": "团队激励机制" },
            { "name": "风险管理" }
          ]
        },
        {
          "name": "商业策略",
          "children": [
            { "name": "定价与竞争" },
            { "name": "创新与价值创造" },
            { "name": "长期主义" }
          ]
        },
        {
          "name": "个人成长",
          "children": [
            { "name": "认知升级" },
            { "name": "建立信誉" },
            { "name": "批判性思维" }
          ]
        }
      ]
    }
  ]
};

// 示例数据
const defaultData = {
    name: '中心主题',
    children: [
        {
            name: '分支1',
            children: [
                { name: '子节点1.1' },
                { name: '子节点1.2' }
            ]
        },
        {
            name: '分支2',
            children: [
                { name: '子节点2.1' },
                { name: '子节点2.2' }
            ]
        }
    ]
};

// 尝试加载本地数据文件（需要通过 HTTP 服务器）
d3.json('data/mindmap.json').then(data => {
    mindmap = new MindMap('mindmap', data);
    console.log('✅ 已加载 data/mindmap.json');
}).catch((error) => {
    console.warn('⚠️ 无法加载 data/mindmap.json (可能需要通过 HTTP 服务器访问)');
    console.warn('使用内置的读书笔记数据');
    console.log('提示: 使用"导入 JSON"按钮加载其他数据文件');
    mindmap = new MindMap('mindmap', readingNotesData);
});
