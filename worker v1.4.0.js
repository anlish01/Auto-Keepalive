// HTML 前端模板 (Vue 3 + Tailwind CSS - Pro v1.4.0 支持任务暂停监控)
const UI_HTML = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>站点保活管理系统 - Pro v1.4.0</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
    <script>
        tailwind.config = { darkMode: 'class' }
    </script>
    <style>
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.4); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(100, 116, 139, 0.7); }
        input[type="checkbox"] { accent-color: #4f46e5; cursor: pointer; }
    </style>
</head>
<body class="transition-colors duration-300 min-h-screen bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-slate-200 p-6 font-sans">
    <div id="app" class="max-w-6xl mx-auto">
        
        <!-- ==================== 1. 独立前端登录页视图 ==================== -->
        <div v-if="!isLoggedIn" class="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div class="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700 max-w-md w-full text-center relative overflow-hidden">
                <div class="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>
                
                <div class="text-5xl mb-4 inline-block p-4 rounded-2xl bg-indigo-50 dark:bg-slate-700/50 border border-indigo-100 dark:border-slate-600 shadow-inner">🔐</div>
                <h2 class="text-2xl font-black text-gray-900 dark:text-white mb-1">系统控制面板登录</h2>
                <p class="text-xs text-gray-400 dark:text-slate-400 mb-8">Auto-Keepalive Pro v1.4.0</p>

                <div class="space-y-4 text-left">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5 ml-1">登录账号</label>
                        <input v-model="loginForm.user" @keyup.enter="doLogin" type="text" placeholder="输入账号" class="w-full p-3.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5 ml-1">安全密码</label>
                        <input v-model="loginForm.pass" @keyup.enter="doLogin" type="password" placeholder="输入密码" class="w-full p-3.5 rounded-xl border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition">
                    </div>
                    <button @click="doLogin" :disabled="isLoggingIn" class="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white p-3.5 rounded-xl font-bold text-sm shadow-lg transition transform active:scale-[0.98] disabled:opacity-50 flex justify-center items-center gap-2">
                        <span v-if="isLoggingIn" class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>{{ isLoggingIn ? '验证安全令牌中...' : '立即登录面板' }}</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- ==================== 2. 主控制面板视图 (已登录) ==================== -->
        <div v-else>
            
            <!-- 头部导航与操作区 -->
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700/80">
                <div>
                    <h1 class="text-2xl font-extrabold flex items-center gap-2.5 text-gray-900 dark:text-white">
                        <span>🌐</span> Auto-Keepalive <span class="text-xs px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800">Pro v1.4.0</span>
                    </h1>
                    <p class="text-xs text-gray-500 dark:text-slate-400 mt-1">当前登录：<span class="font-bold text-indigo-500">{{ loggedInUser }}</span> &nbsp;|&nbsp; Serverless 多用户脉搏监控中枢</p>
                </div>
                
                <div class="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-end">
                    <span class="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-medium animate-pulse mr-1" v-if="hasUnsavedChanges">⚠️ 更改待保存</span>
                    
                    <button @click="saveConfig" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-xl shadow-sm transition font-bold text-xs flex items-center gap-1">
                        <span>💾</span> 保存配置至服务器
                    </button>
                    
                    <button @click="toggleTheme" 
                            class="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-all border shadow-sm select-none"
                            :class="isDark ? 'bg-slate-950 text-amber-300 border-slate-700' : 'bg-gray-50 text-slate-700 border-gray-200'">
                        <span>{{ isDark ? '🌙' : '☀️' }}</span>
                        <span class="hidden sm:inline">{{ isDark ? '深色' : '浅色' }}</span>
                    </button>

                    <button @click="doLogout" class="bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:hover:bg-red-900/60 dark:text-red-400 border border-red-200 dark:border-red-800/80 px-3 py-2 rounded-xl transition font-bold text-xs flex items-center gap-1 ml-1" title="销毁当前会话令牌">
                        <span>🚪</span> <span class="hidden sm:inline">退出</span>
                    </button>
                </div>
            </div>

            <!-- 导航标签栏 -->
            <div class="flex border-b border-gray-200 dark:border-slate-700 mb-6 gap-2 overflow-x-auto pb-1">
                <button @click="currentTab = 'dashboard'" :class="currentTab === 'dashboard' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/50'" class="py-2.5 px-5 rounded-t-xl transition text-sm whitespace-nowrap">
                    📊 运行概览
                </button>
                <button @click="currentTab = 'tasks'" :class="currentTab === 'tasks' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/50'" class="py-2.5 px-5 rounded-t-xl transition text-sm whitespace-nowrap">
                    🔗 保活任务 ({{ config.tasks.length }})
                </button>
                <button @click="currentTab = 'channels'" :class="currentTab === 'channels' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/50'" class="py-2.5 px-5 rounded-t-xl transition text-sm whitespace-nowrap">
                    📢 通知渠道 ({{ config.channels.length }})
                </button>
                <button @click="currentTab = 'logs'" :class="currentTab === 'logs' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/50'" class="py-2.5 px-5 rounded-t-xl transition text-sm whitespace-nowrap">
                    📜 运行日志
                </button>
                <button @click="currentTab = 'users'" :class="currentTab === 'users' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-bold border-b-2 border-indigo-600 dark:border-indigo-400' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/50'" class="py-2.5 px-5 rounded-t-xl transition text-sm whitespace-nowrap">
                    👥 系统账号
                </button>
            </div>

            <!-- 标签页主体区 -->
            <div class="min-h-[500px]">
                
                <!-- 1. 运行概览 -->
                <div v-if="currentTab === 'dashboard'" class="space-y-6">
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col items-center justify-center">
                            <div class="text-xs text-gray-400 dark:text-slate-400 mb-1 font-medium">总保活任务数</div>
                            <div class="text-3xl sm:text-4xl font-black text-gray-800 dark:text-white">{{ config.tasks.length }}</div>
                        </div>
                        <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col items-center justify-center">
                            <div class="text-xs text-gray-400 dark:text-slate-400 mb-1 font-medium">正常运行</div>
                            <div class="text-3xl sm:text-4xl font-black text-green-500 dark:text-green-400">{{ config.tasks.filter(t => !t.paused && t.status === 'ok').length }}</div>
                        </div>
                        <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col items-center justify-center">
                            <div class="text-xs text-gray-400 dark:text-slate-400 mb-1 font-medium">访问异常</div>
                            <div class="text-3xl sm:text-4xl font-black text-red-500 dark:text-red-400">{{ config.tasks.filter(t => !t.paused && t.status === 'down').length }}</div>
                        </div>
                        <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col items-center justify-center">
                            <div class="text-xs text-gray-400 dark:text-slate-400 mb-1 font-medium">已暂停监控</div>
                            <div class="text-3xl sm:text-4xl font-black text-amber-500 dark:text-amber-400">{{ config.tasks.filter(t => t.paused).length }}</div>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
                        <div class="flex justify-between items-center p-5 border-b border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/50">
                            <h2 class="text-sm font-bold text-gray-800 dark:text-slate-200">实时任务脉搏清单</h2>
                            <button @click="loadConfig" class="text-xs bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-slate-600 px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-slate-600 transition flex items-center gap-1">
                                <span>🔄</span> 刷新状态
                            </button>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr class="border-b border-gray-200 dark:border-slate-700 text-xs text-gray-400 dark:text-slate-400 bg-gray-50/20 dark:bg-slate-900/20">
                                        <th class="p-4 font-semibold w-1/4">任务名称</th>
                                        <th class="p-4 font-semibold w-1/3">目标 URL</th>
                                        <th class="p-4 font-semibold w-1/6">当前状态</th>
                                        <th class="p-4 font-semibold">最近访问时间</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100 dark:divide-slate-700/60">
                                    <tr v-for="(task, idx) in config.tasks" :key="idx" class="hover:bg-gray-50/80 dark:hover:bg-slate-700/40 transition" :class="{'opacity-60': task.paused}">
                                        <td class="p-4 font-bold text-gray-800 dark:text-slate-200">{{ task.name }}</td>
                                        <td class="p-4"><a :href="task.url" target="_blank" class="text-indigo-500 dark:text-indigo-400 hover:underline text-xs font-mono break-all">{{ task.url }}</a></td>
                                        <td class="p-4">
                                            <span v-if="task.paused" class="px-2.5 py-1 bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/80 rounded-md text-xs font-medium">⏸️ 已暂停</span>
                                            <span v-else-if="task.status === 'ok'" class="px-2.5 py-1 bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/80 rounded-md text-xs font-medium">✅ 正常访问</span>
                                            <span v-else-if="task.status === 'down'" class="px-2.5 py-1 bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/80 rounded-md text-xs font-medium">🚨 访问异常</span>
                                            <span v-else class="px-2.5 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 rounded-md text-xs font-medium">⏳ 等待轮询</span>
                                        </td>
                                        <td class="p-4 text-xs text-gray-400 dark:text-slate-400 font-mono">{{ formatTime(task.lastCheck) }}</td>
                                    </tr>
                                    <tr v-if="config.tasks.length === 0">
                                        <td colspan="4" class="p-12 text-center text-gray-400 dark:text-slate-500">暂无保活任务，请前往“保活任务”添加。</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- 2. 保活任务管理 -->
                <div v-if="currentTab === 'tasks'" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 max-w-4xl mx-auto space-y-6">
                    <div class="p-5 bg-gray-50 dark:bg-slate-900/60 rounded-2xl border border-gray-200 dark:border-slate-700">
                        <h3 class="font-extrabold text-sm text-gray-800 dark:text-slate-200 mb-4 flex items-center gap-1.5">
                            <span>➕</span> 新增保活任务
                        </h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <input v-model="newTask.name" placeholder="任务名称 (如: Koyeb节点1)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-sm font-medium">
                            <input v-model.number="newTask.interval" type="number" placeholder="轮询间隔 (分钟，如: 5)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-sm font-medium">
                            <input v-model="newTask.url" placeholder="完整 URL 地址 (http(s)://...)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-sm md:col-span-2 font-mono">
                        </div>
                        
                        <div class="mb-2 text-xs font-bold text-gray-500 dark:text-slate-400">分配通知渠道 (可多选):</div>
                        <div class="max-h-32 overflow-y-auto border border-gray-200 dark:border-slate-700 p-3 rounded-xl mb-4 bg-white dark:bg-slate-800">
                            <div class="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                                <label v-for="(ch, idx) in config.channels" :key="idx" class="flex items-center space-x-2 cursor-pointer p-1.5 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg transition text-xs font-medium">
                                    <input type="checkbox" :value="ch.name" v-model="newTask.notifyChannels" class="rounded border-gray-300">
                                    <span class="truncate">{{ ch.name }}</span>
                                </label>
                            </div>
                            <div v-if="config.channels.length === 0" class="text-gray-400 dark:text-slate-500 text-xs py-2 text-center">尚未配置通知渠道，请先前往“通知渠道”添加。</div>
                        </div>
                        <button @click="addTask" class="w-full bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500 text-white p-3 rounded-xl transition font-bold text-sm shadow-sm">
                            确认添加新任务
                        </button>
                    </div>

                    <div class="space-y-3">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50 dark:bg-slate-900/40 p-3.5 rounded-xl border border-gray-200 dark:border-slate-700/80">
                            <label class="flex items-center gap-2 text-xs font-extrabold text-gray-700 dark:text-slate-300 cursor-pointer select-none">
                                <input type="checkbox" v-model="selectAllTasks" class="w-4 h-4 rounded border-gray-300">
                                <span>全选任务列表 (已选 {{ selectedTaskIndices.length }}/{{ config.tasks.length }} 项)</span>
                            </label>
                            <div class="flex flex-wrap items-center gap-2 self-end sm:self-auto" v-if="selectedTaskIndices.length > 0">
                                <button @click="batchTogglePause(true)" class="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition">
                                    ⏸️ 批量暂停
                                </button>
                                <button @click="batchTogglePause(false)" class="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition">
                                    ▶️ 批量恢复
                                </button>
                                <button @click="openBatchChannelModal" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition flex items-center gap-1">
                                    <span>📦</span> 批量分配渠道
                                </button>
                                <button @click="batchRemoveTasks" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition">
                                    批量删除
                                </button>
                            </div>
                        </div>

                        <div v-for="(task, idx) in config.tasks" :key="idx" 
                             class="p-4 border rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3 hover:shadow-md transition bg-white dark:bg-slate-800"
                             :class="[
                                 selectedTaskIndices.includes(idx) ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50/20 dark:bg-indigo-950/20 shadow-sm' : 'border-gray-200 dark:border-slate-700',
                                 task.paused ? 'opacity-65 bg-gray-50/70 dark:bg-slate-900/50' : ''
                             ]">
                            <div class="flex items-start sm:items-center gap-3.5 pr-4 overflow-hidden">
                                <input type="checkbox" :value="idx" v-model="selectedTaskIndices" class="w-4 h-4 mt-1 sm:mt-0 rounded border-gray-300 flex-shrink-0">
                                <div class="overflow-hidden">
                                    <div class="font-extrabold text-base text-gray-900 dark:text-white flex flex-wrap items-center gap-2">
                                        <span>{{ task.name }}</span>
                                        <span class="text-xs font-normal bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 px-2 py-0.5 rounded-full">{{ task.interval }} 分钟/次</span>
                                        <span v-if="task.paused" class="text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">⏸️ 已暂停</span>
                                    </div>
                                    <div class="text-xs text-gray-400 dark:text-slate-400 mt-1 font-mono truncate max-w-lg">{{ task.url }}</div>
                                    <div class="text-xs mt-2 text-indigo-600 dark:text-indigo-400 font-medium truncate">通知分发至: {{ task.notifyChannels.join(', ') || '静默不通知' }}</div>
                                </div>
                            </div>
                            <div class="flex gap-1.5 flex-shrink-0 self-end sm:self-auto">
                                <button @click="toggleTaskPause(idx)" 
                                        class="px-3 py-1.5 rounded-xl transition text-xs font-bold border"
                                        :class="task.paused ? 'text-green-600 dark:text-green-400 border-green-200 dark:border-green-800 hover:bg-green-50 dark:hover:bg-green-950/50' : 'text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-950/50'">
                                    {{ task.paused ? '▶️ 恢复' : '⏸️ 暂停' }}
                                </button>
                                <button @click="openEditTaskModal(idx)" class="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl transition text-xs font-bold border border-gray-200 dark:border-slate-700">编辑</button>
                                <button @click="removeTask(idx)" class="text-red-500 hover:bg-red-50 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl transition text-xs font-bold border border-gray-200 dark:border-slate-700">删除</button>
                            </div>
                        </div>
                        <div v-if="config.tasks.length === 0" class="text-center text-gray-400 dark:text-slate-500 py-8 text-sm">任务列表为空</div>
                    </div>
                </div>

                <!-- 3. 通知渠道管理 -->
                <div v-if="currentTab === 'channels'" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 max-w-4xl mx-auto space-y-6">
                    <div class="p-5 bg-gray-50 dark:bg-slate-900/60 rounded-2xl border border-gray-200 dark:border-slate-700">
                        <h3 class="font-extrabold text-sm text-gray-800 dark:text-slate-200 mb-4 flex items-center gap-1.5">
                            <span>➕</span> 新增推送渠道
                        </h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <select v-model="newChannel.type" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-sm font-medium">
                                <option value="telegram">Telegram 机器人</option>
                                <option value="bark">Bark (iOS 原生推送)</option>
                                <option value="pushplus">PushPlus 推送加</option>
                                <option value="notifyx">NotifyX 码达推送 (官方内置)</option>
                                <option value="dingtalk">钉钉 (DingTalk)</option>
                                <option value="lark">飞书 (Lark)</option>
                                <option value="resend">Resend 邮件推送</option>
                                <option value="gotify">Gotify</option>
                                <option value="ntfy">Ntfy</option>
                                <option value="webhook">自定义通用 Webhook</option>
                            </select>
                            <input v-model="newChannel.name" placeholder="设置一个渠道别名 (如: 主力群)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-sm font-medium">
                        </div>
                        
                        <div class="space-y-3 mb-4">
                            <template v-if="newChannel.type === 'telegram'">
                                <input v-model="newChannel.token" placeholder="Bot Token" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.chatId" placeholder="Chat ID" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>
                            
                            <template v-if="newChannel.type === 'bark'">
                                <input v-model="newChannel.token" placeholder="Bark Device Key (设备标识)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.url" placeholder="自定义 Bark 服务器 URL (选填，默认 https://api.day.app)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>

                            <template v-if="newChannel.type === 'pushplus'">
                                <input v-model="newChannel.token" placeholder="PushPlus Token" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>

                            <template v-if="newChannel.type === 'notifyx'">
                                <input v-model="newChannel.token" placeholder="API 密钥 (Key)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <div class="text-xs text-gray-400 dark:text-slate-500 px-1">💡 已内置网关，仅需填入 Key。</div>
                            </template>

                            <template v-if="['dingtalk', 'lark'].includes(newChannel.type)">
                                <input v-model="newChannel.url" placeholder="完整 Webhook URL 地址" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.secret" placeholder="加签密钥 Secret (选填，留空则不校验签名)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>

                            <template v-if="newChannel.type === 'webhook'">
                                <input v-model="newChannel.url" placeholder="完整 Webhook URL 地址" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <textarea v-model="newChannel.headers" placeholder='自定义 Headers (JSON格式，选填)' class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono" rows="2"></textarea>
                            </template>

                            <template v-if="newChannel.type === 'resend'">
                                <input v-model="newChannel.token" placeholder="Resend API Key" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.fromEmail" placeholder="发件邮箱 (From)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.toEmail" placeholder="收件邮箱 (To)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>

                            <template v-if="newChannel.type === 'gotify'">
                                <input v-model="newChannel.url" placeholder="Server URL (不带结尾/)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.token" placeholder="App Token" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>

                            <template v-if="newChannel.type === 'ntfy'">
                                <input v-model="newChannel.url" placeholder="Server URL (默认 https://ntfy.sh)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                                <input v-model="newChannel.topic" placeholder="订阅主题 (Topic)" class="w-full p-3 border rounded-xl bg-white dark:bg-slate-800 dark:border-slate-700 text-xs font-mono">
                            </template>
                        </div>

                        <div class="flex gap-3 mt-2">
                            <button @click="testChannel" class="w-1/3 bg-slate-700 hover:bg-slate-800 text-white p-3 rounded-xl transition font-bold text-xs shadow-sm flex justify-center items-center gap-1.5">
                                <span>🔔</span> 测试发送
                            </button>
                            <button @click="addChannel" class="w-2/3 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition font-bold text-sm shadow-sm">
                                确认添加渠道
                            </button>
                        </div>
                    </div>

                    <div class="space-y-3">
                        <h3 class="font-bold text-sm text-gray-700 dark:text-slate-300 px-1">📋 已配置渠道列表</h3>
                        <div v-for="(ch, idx) in config.channels" :key="idx" class="p-4 border border-gray-200 dark:border-slate-700 rounded-2xl flex justify-between items-center hover:shadow-md transition bg-white dark:bg-slate-800">
                            <div>
                                <div class="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2.5">
                                    {{ ch.name }} 
                                    <span class="text-xs bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-md uppercase font-bold">{{ ch.type }}</span>
                                </div>
                            </div>
                            <div class="flex gap-1.5">
                                <button @click="openEditChannelModal(idx)" class="text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl transition text-xs font-bold border border-gray-200 dark:border-slate-700">编辑</button>
                                <button @click="removeChannel(idx)" class="text-red-500 hover:bg-red-50 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl transition text-xs font-bold border border-gray-200 dark:border-slate-700">删除</button>
                            </div>
                        </div>
                        <div v-if="config.channels.length === 0" class="text-center text-gray-400 dark:text-slate-500 py-8 text-sm">渠道列表为空</div>
                    </div>
                </div>

                <!-- 4. 运行日志系统 -->
                <div v-if="currentTab === 'logs'" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 max-w-5xl mx-auto space-y-4">
                    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 dark:border-slate-700 pb-4 gap-2">
                        <div>
                            <h2 class="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <span>📜</span> 后台轮询监控结果日志
                            </h2>
                            <p class="text-xs text-gray-400 dark:text-slate-400 mt-0.5">自动截取并保留最近 100 次定时脉搏探测的原始记录</p>
                        </div>
                        <div class="flex gap-2 self-end sm:self-auto">
                            <button @click="clearLogs" class="text-xs text-red-500 hover:bg-red-50 dark:hover:bg-slate-700 px-3 py-1.5 rounded-xl border border-red-200 dark:border-slate-600 transition font-medium">🗑️ 清空日志</button>
                            <button @click="fetchLogs" class="text-xs bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-slate-600 px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-slate-600 transition font-bold flex items-center gap-1">🔄 刷新数据</button>
                        </div>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse text-xs font-mono">
                            <thead>
                                <tr class="border-b border-gray-200 dark:border-slate-700 text-gray-400 dark:text-slate-400 bg-gray-50/40 dark:bg-slate-900/40">
                                    <th class="p-3 w-40 font-semibold">探测时间</th>
                                    <th class="p-3 w-48 font-semibold">任务名称</th>
                                    <th class="p-3 w-28 font-semibold">探测结果</th>
                                    <th class="p-3 font-semibold">返回详情 / HTTP 耗时</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100 dark:divide-slate-700/60 font-sans">
                                <tr v-for="(item, idx) in logs" :key="idx" class="hover:bg-gray-50/80 dark:hover:bg-slate-700/40 transition">
                                    <td class="p-3 text-gray-400 dark:text-slate-400 font-mono whitespace-nowrap">{{ formatLogTime(item.time) }}</td>
                                    <td class="p-3 font-bold text-gray-800 dark:text-slate-200">{{ item.taskName }}</td>
                                    <td class="p-3">
                                        <span v-if="item.status === 'ok'" class="px-2 py-0.5 bg-green-100 dark:bg-green-950/80 text-green-700 dark:text-green-400 rounded text-xs font-semibold">正常 (OK)</span>
                                        <span v-else class="px-2 py-0.5 bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 rounded text-xs font-semibold">异常 (Down)</span>
                                    </td>
                                    <td class="p-3 text-gray-600 dark:text-slate-300 font-mono truncate max-w-md" :title="item.detail">{{ item.detail }}</td>
                                </tr>
                                <tr v-if="logs.length === 0">
                                    <td colspan="4" class="p-12 text-center text-gray-400 dark:text-slate-500 font-sans text-sm">暂无轮询日志记录</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- 5. 账号权限管理 -->
                <div v-if="currentTab === 'users'" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 max-w-4xl mx-auto space-y-6">
                    <div class="border border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/20 p-5 rounded-2xl">
                        <h3 class="font-extrabold text-sm text-indigo-800 dark:text-indigo-300 mb-2 flex items-center gap-1.5">👑 超级管理员 (Root)</h3>
                        <p class="text-xs text-gray-500 dark:text-slate-400 mb-4">拥有系统最高权限。此账号的密码受 Cloudflare 环境变量严格保护，面板内不可删除与修改。</p>
                        <div class="flex flex-col sm:flex-row gap-4">
                            <input :value="rootUsername" disabled class="w-full sm:w-1/2 p-3 border rounded-xl bg-gray-200/60 dark:bg-slate-900/60 dark:border-slate-700 text-sm font-bold text-gray-500 cursor-not-allowed">
                            <input value="********" disabled type="password" class="w-full sm:w-1/2 p-3 border rounded-xl bg-gray-200/60 dark:bg-slate-900/60 dark:border-slate-700 text-sm text-gray-500 cursor-not-allowed">
                        </div>
                    </div>

                    <div class="p-5 bg-gray-50 dark:bg-slate-900/60 rounded-2xl border border-gray-200 dark:border-slate-700">
                        <div class="flex justify-between items-center mb-4">
                            <div>
                                <h3 class="font-extrabold text-sm text-gray-800 dark:text-slate-200 flex items-center gap-1.5"><span>👥</span> 面板子账号管理</h3>
                                <p class="text-xs text-gray-500 dark:text-slate-400 mt-1">您可随时在此添加或撤销团队子账号。修改后需点击下方保存按钮。</p>
                            </div>
                            <button @click="addUser" class="text-xs bg-indigo-100 hover:bg-indigo-200 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300 dark:hover:bg-indigo-800 px-4 py-2 rounded-xl transition font-bold border border-indigo-200 dark:border-indigo-700">➕ 添加账号</button>
                        </div>
                        
                        <div class="space-y-3 mb-6">
                            <div v-for="(user, idx) in sysUsers" :key="idx" class="flex flex-col sm:flex-row gap-3 items-center bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm">
                                <input v-model="user.username" placeholder="设置子账号用户名" class="w-full sm:w-5/12 p-2.5 border rounded-lg bg-gray-50 dark:bg-slate-900 dark:border-slate-600 text-sm font-bold">
                                <input v-model="user.password" placeholder="设置访问密码" class="w-full sm:w-5/12 p-2.5 border rounded-lg bg-gray-50 dark:bg-slate-900 dark:border-slate-600 text-sm">
                                <button @click="removeUser(idx)" class="w-full sm:w-2/12 text-red-500 hover:bg-red-50 dark:hover:bg-slate-700 p-2.5 rounded-lg transition text-xs font-bold border border-transparent hover:border-red-200">删除</button>
                            </div>
                            <div v-if="sysUsers.length === 0" class="text-center text-gray-400 dark:text-slate-500 py-6 text-sm">暂无附加子账号，点击右上角添加。</div>
                        </div>

                        <button @click="saveUsers" class="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition font-bold text-sm shadow-sm flex justify-center items-center gap-2">
                            <span>💾</span> 确认应用并保存所有子账号配置
                        </button>
                    </div>
                </div>

            </div>

            <!-- ==================== 模态框弹窗区 (Modal) ==================== -->
            
            <!-- 1. 批量分配通知渠道弹窗 Modal -->
            <div v-if="showBatchModal" class="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-200">
                <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div class="px-6 py-4 bg-gray-50 dark:bg-slate-900/50 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
                        <h3 class="font-black text-base text-indigo-600 dark:text-indigo-400 flex items-center gap-2">📦 批量分配通知渠道</h3>
                        <button @click="showBatchModal = false" class="text-gray-400 hover:text-gray-600 dark:hover:text-white text-xl">&times;</button>
                    </div>
                    <div class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                        <div class="text-xs text-amber-700 dark:text-amber-300 font-bold bg-amber-50 dark:bg-amber-950/50 p-3 rounded-xl border border-amber-200 dark:border-amber-800">
                            💡 即将为已勾选的 {{ selectedTaskIndices.length }} 个保活任务执行批量同步
                        </div>
                        <div>
                            <label class="block text-xs font-extrabold text-gray-500 dark:text-slate-400 mb-2">选择覆盖逻辑</label>
                            <div class="grid grid-cols-2 gap-3">
                                <label class="flex items-center gap-2 p-3 rounded-xl border cursor-pointer font-bold text-xs" :class="batchMode === 'overwrite' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400' : 'border-gray-200 dark:border-slate-700'">
                                    <input type="radio" value="overwrite" v-model="batchMode" name="bmode" class="accent-indigo-600">
                                    <span>完全替换 (抹除原有)</span>
                                </label>
                                <label class="flex items-center gap-2 p-3 rounded-xl border cursor-pointer font-bold text-xs" :class="batchMode === 'append' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400' : 'border-gray-200 dark:border-slate-700'">
                                    <input type="radio" value="append" v-model="batchMode" name="bmode" class="accent-indigo-600">
                                    <span>追加合并 (保留原有)</span>
                                </label>
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-extrabold text-gray-500 dark:text-slate-400 mb-2">勾选目标通知渠道</label>
                            <div class="grid grid-cols-2 gap-2 p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 max-h-40 overflow-y-auto">
                                <label v-for="(ch, idx) in config.channels" :key="idx" class="flex items-center space-x-2 cursor-pointer text-xs font-medium p-1">
                                    <input type="checkbox" :value="ch.name" v-model="batchNotifyChannels" class="rounded border-gray-300">
                                    <span class="truncate">{{ ch.name }}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div class="px-6 py-4 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-200 dark:border-slate-700 flex justify-end gap-3">
                        <button @click="showBatchModal = false" class="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 font-bold text-xs">取消</button>
                        <button @click="confirmBatchAssign" class="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-xs">确认批量生效</button>
                    </div>
                </div>
            </div>

            <!-- 2. 单个任务编辑弹窗 Modal -->
            <div v-if="showTaskModal" class="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-200">
                <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div class="px-6 py-4 bg-gray-50 dark:bg-slate-900/50 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
                        <h3 class="font-black text-base text-indigo-600 dark:text-indigo-400">✏️ 编辑保活任务</h3>
                        <button @click="showTaskModal = false" class="text-gray-400 hover:text-gray-600 dark:hover:text-white text-xl">&times;</button>
                    </div>
                    <div class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                        <input v-model="editingTask.name" placeholder="任务名称" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-sm font-bold">
                        <input v-model="editingTask.url" placeholder="URL 地址" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 font-mono text-xs">
                        <input v-model.number="editingTask.interval" type="number" placeholder="访问间隔 (分钟)" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-sm">
                        <label class="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 cursor-pointer p-2.5 rounded-xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/50 dark:bg-amber-950/30">
                            <input type="checkbox" v-model="editingTask.paused" class="w-4 h-4 rounded">
                            <span>⏸️ 暂停此任务的定时监控（跳过轮询与通知）</span>
                        </label>
                        <div class="grid grid-cols-2 gap-2 p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 max-h-32 overflow-y-auto">
                            <label v-for="(ch, idx) in config.channels" :key="idx" class="flex items-center space-x-2 cursor-pointer text-xs font-medium">
                                <input type="checkbox" :value="ch.name" v-model="editingTask.notifyChannels" class="rounded border-gray-300">
                                <span class="truncate">{{ ch.name }}</span>
                            </label>
                        </div>
                    </div>
                    <div class="px-6 py-4 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-200 dark:border-slate-700 flex justify-end gap-3">
                        <button @click="showTaskModal = false" class="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-slate-600 text-xs font-bold text-gray-700 dark:text-gray-300">取消</button>
                        <button @click="confirmEditTask" class="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold">保存修改</button>
                    </div>
                </div>
            </div>

            <!-- 3. 渠道编辑弹窗 Modal -->
            <div v-if="showChannelModal" class="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-200">
                <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div class="px-6 py-4 bg-gray-50 dark:bg-slate-900/50 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
                        <h3 class="font-black text-base text-purple-600 dark:text-purple-400">✏️ 编辑渠道</h3>
                        <button @click="showChannelModal = false" class="text-gray-400 hover:text-gray-600 dark:hover:text-white text-xl">&times;</button>
                    </div>
                    <div class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                        <input v-model="editingChannel.name" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-sm font-bold">
                        
                        <template v-if="editingChannel.type === 'telegram'">
                            <input v-model="editingChannel.token" placeholder="Bot Token" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                            <input v-model="editingChannel.chatId" placeholder="Chat ID" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                        </template>

                        <template v-if="editingChannel.type === 'bark'">
                            <input v-model="editingChannel.token" placeholder="Bark Device Key" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                            <input v-model="editingChannel.url" placeholder="Bark Server URL" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                        </template>
                        
                        <template v-if="['pushplus', 'notifyx'].includes(editingChannel.type)">
                            <input v-model="editingChannel.token" placeholder="Token / API Key" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                        </template>
                        <template v-if="['dingtalk', 'lark', 'webhook'].includes(editingChannel.type)">
                            <input v-model="editingChannel.url" placeholder="Webhook URL" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                        </template>
                        <template v-if="['dingtalk', 'lark'].includes(editingChannel.type)">
                            <input v-model="editingChannel.secret" placeholder="Secret" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs">
                        </template>
                        <template v-if="editingChannel.type === 'webhook'">
                            <textarea v-model="editingChannel.headers" placeholder="Headers (JSON)" class="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-900 dark:border-slate-700 text-xs"></textarea>
                        </template>
                    </div>
                    <div class="px-6 py-4 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-200 dark:border-slate-700 flex justify-between">
                        <button @click="testEditingChannel" class="px-4 py-2 bg-slate-700 text-white rounded-xl text-xs font-bold">🔔 测试此配置</button>
                        <div class="flex gap-2">
                            <button @click="showChannelModal = false" class="px-4 py-2 rounded-xl border border-gray-300 dark:border-slate-600 text-xs font-bold text-gray-700 dark:text-gray-300">取消</button>
                            <button @click="confirmEditChannel" class="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold">保存修改</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    </div>

    <script>
        const { createApp, ref, computed, onMounted, watch } = Vue;

        createApp({
            setup() {
                const isDark = ref(false);
                const currentTab = ref('dashboard');
                const hasUnsavedChanges = ref(false);
                const config = ref({ tasks: [], channels: [] });
                const logs = ref([]); 
                
                const isLoggedIn = ref(false);
                const isLoggingIn = ref(false);
                const loginForm = ref({ user: '', pass: '' });
                const loggedInUser = ref('');
                
                const sysUsers = ref([]);
                const rootUsername = ref('');

                const defaultChannel = () => ({ type: 'telegram', name: '', token: '', url: '', chatId: '', fromEmail: '', toEmail: '', topic: '', secret: '', headers: '' });
                const newChannel = ref(defaultChannel());
                const newTask = ref({ name: '', url: '', interval: 5, notifyChannels: [], status: 'pending', lastCheck: 0, paused: false });

                const selectedTaskIndices = ref([]);
                const showBatchModal = ref(false);
                const batchMode = ref('overwrite');
                const batchNotifyChannels = ref([]);

                const showTaskModal = ref(false);
                const editingTaskIndex = ref(null);
                const editingTask = ref({});

                const showChannelModal = ref(false);
                const editingChannelIndex = ref(null);
                const editingChannel = ref({});
                const oldChannelNameForCascade = ref('');

                watch(() => config.value, () => {
                    if (isLoggedIn.value) hasUnsavedChanges.value = true;
                }, { deep: true });

                const toggleTheme = () => {
                    isDark.value = !isDark.value;
                    if (isDark.value) {
                        document.documentElement.classList.add('dark');
                        localStorage.setItem('theme', 'dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                        localStorage.setItem('theme', 'light');
                    }
                };

                const formatTime = (ts) => ts ? new Date(ts).toLocaleString('zh-CN', { hour12: false }) : '尚未探测';
                const formatLogTime = (ts) => new Date(ts).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

                const checkAuthSession = async () => {
                    try {
                        const res = await fetch('/api/check-session');
                        if (res.ok) {
                            const data = await res.json();
                            loggedInUser.value = data.user;
                            isLoggedIn.value = true;
                            loadAllData();
                        }
                    } catch(e){}
                };

                const doLogin = async () => {
                    if (!loginForm.value.user || !loginForm.value.pass) return alert('账号密码不能为空');
                    isLoggingIn.value = true;
                    try {
                        const res = await fetch('/api/login', {
                            method: 'POST', headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(loginForm.value)
                        });
                        if (res.ok) {
                            loggedInUser.value = loginForm.value.user;
                            isLoggedIn.value = true;
                            loadAllData();
                        } else alert('❌ 登录验证失败：账号或密码不正确！');
                    } catch(e) { alert('网络异常'); }
                    finally { isLoggingIn.value = false; }
                };

                const doLogout = async () => {
                    if (!confirm('确定要退出当前面板管理吗？')) return;
                    await fetch('/api/logout', { method: 'POST' });
                    isLoggedIn.value = false;
                    loginForm.value = { user: '', pass: '' };
                };

                const loadAllData = () => {
                    loadConfig();
                    fetchLogs();
                    fetchUsers();
                };

                const fetchUsers = async () => {
                    try {
                        const res = await fetch('/api/users');
                        if (res.ok) {
                            const data = await res.json();
                            rootUsername.value = data.rootUser;
                            sysUsers.value = data.users || [];
                        }
                    } catch(e){}
                };

                const saveUsers = async () => {
                    for(let u of sysUsers.value) {
                        if(!u.username || !u.password) return alert('子账号的用户名和密码不能为空！');
                        if(u.username === rootUsername.value) return alert('子账号不能与超级管理员(Root)同名！');
                    }
                    try {
                        const res = await fetch('/api/users', {
                            method: 'POST', headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(sysUsers.value)
                        });
                        if(res.ok) alert('✅ 子账号配置已安全下发保存！');
                        else alert('保存失败');
                    } catch(e){ alert('保存失败'); }
                };

                const addUser = () => sysUsers.value.push({username: '', password: ''});
                const removeUser = (idx) => sysUsers.value.splice(idx, 1);

                const loadConfig = async () => {
                    try {
                        const res = await fetch('/api/config');
                        if (res.ok) {
                            const data = await res.json();
                            if (data.tasks) {
                                config.value = data;
                                setTimeout(() => hasUnsavedChanges.value = false, 50);
                            }
                        }
                    } catch (e) {}
                };

                const saveConfig = async () => {
                    try {
                        const res = await fetch('/api/config', {
                            method: 'POST', headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(config.value)
                        });
                        if (res.ok) {
                            hasUnsavedChanges.value = false;
                            alert('✅ 配置已成功保存到 Cloudflare KV 数据库并生效！');
                        } else alert('保存失败');
                    } catch (e) { alert('保存失败'); }
                };

                const fetchLogs = async () => {
                    try {
                        const res = await fetch('/api/logs');
                        if (res.ok) logs.value = await res.json();
                    } catch(e){}
                };

                const clearLogs = async () => {
                    if(!confirm('确定要彻底清空后台轮询监控日志吗？')) return;
                    await fetch('/api/logs', { method: 'DELETE' });
                    logs.value = [];
                };

                const executeTest = async (payload) => {
                    try {
                        const res = await fetch('/api/test-channel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
                        const data = await res.json();
                        if (data.status === 'ok') alert('✅ 测试消息发送成功！请前往接收端核实。');
                        else alert('❌ 测试发送失败:\\n' + (data.message || '未知错误'));
                    } catch (e) { alert('❌ 网络异常:\\n' + e.message); }
                };
                const testChannel = () => { if (!newChannel.value.type) return alert('请选择渠道类型'); executeTest(newChannel.value); };
                const testEditingChannel = () => executeTest(editingChannel.value);

                // ===== 暂停 / 恢复控制逻辑 =====
                const toggleTaskPause = (idx) => {
                    config.value.tasks[idx].paused = !config.value.tasks[idx].paused;
                };

                const batchTogglePause = (pauseState) => {
                    selectedTaskIndices.value.forEach(idx => {
                        config.value.tasks[idx].paused = pauseState;
                    });
                    selectedTaskIndices.value = [];
                };

                const selectAllTasks = computed({
                    get: () => config.value.tasks.length > 0 && selectedTaskIndices.value.length === config.value.tasks.length,
                    set: (val) => { selectedTaskIndices.value = val ? config.value.tasks.map((_, i) => i) : []; }
                });
                const openBatchChannelModal = () => { batchNotifyChannels.value = []; batchMode.value = 'overwrite'; showBatchModal.value = true; };
                const confirmBatchAssign = () => {
                    selectedTaskIndices.value.forEach(idx => {
                        const t = config.value.tasks[idx];
                        if (batchMode.value === 'overwrite') t.notifyChannels = [...batchNotifyChannels.value];
                        else if (batchMode.value === 'append') t.notifyChannels = Array.from(new Set([...(t.notifyChannels || []), ...batchNotifyChannels.value]));
                    });
                    showBatchModal.value = false; selectedTaskIndices.value = []; 
                };
                const batchRemoveTasks = () => {
                    if (!confirm('⚠️ 危险操作：确定要批量彻底删除勾选的 ' + selectedTaskIndices.value.length + ' 个任务吗？')) return;
                    const sorted = [...selectedTaskIndices.value].sort((a, b) => b - a);
                    sorted.forEach(idx => config.value.tasks.splice(idx, 1));
                    selectedTaskIndices.value = [];
                };

                const addChannel = () => {
                    if (!newChannel.value.name) return alert('请填写渠道别名');
                    config.value.channels.push({ ...newChannel.value });
                    newChannel.value = defaultChannel();
                };
                const openEditChannelModal = (idx) => {
                    editingChannelIndex.value = idx;
                    editingChannel.value = JSON.parse(JSON.stringify(config.value.channels[idx]));
                    oldChannelNameForCascade.value = editingChannel.value.name;
                    showChannelModal.value = true;
                };
                const confirmEditChannel = () => {
                    if (!editingChannel.value.name) return alert('渠道名称不能为空');
                    const newName = editingChannel.value.name;
                    const oldName = oldChannelNameForCascade.value;
                    config.value.channels[editingChannelIndex.value] = { ...editingChannel.value };
                    if (oldName !== newName) {
                        config.value.tasks.forEach(t => {
                            const idx = t.notifyChannels.indexOf(oldName);
                            if (idx !== -1) t.notifyChannels.splice(idx, 1, newName);
                        });
                    }
                    showChannelModal.value = false;
                };
                const removeChannel = (idx) => {
                    const chName = config.value.channels[idx].name;
                    config.value.tasks.forEach(t => {
                        const i = t.notifyChannels.indexOf(chName);
                        if (i !== -1) t.notifyChannels.splice(i, 1);
                    });
                    config.value.channels.splice(idx, 1);
                };

                const addTask = () => {
                    if (!newTask.value.name || !newTask.value.url) return alert('请完整填写任务名和URL');
                    config.value.tasks.push({ ...newTask.value });
                    newTask.value = { name: '', url: '', interval: 5, notifyChannels: [], status: 'pending', lastCheck: 0, paused: false };
                    selectedTaskIndices.value = []; 
                };
                const openEditTaskModal = (idx) => {
                    editingTaskIndex.value = idx;
                    editingTask.value = JSON.parse(JSON.stringify(config.value.tasks[idx]));
                    if (!editingTask.value.notifyChannels) editingTask.value.notifyChannels = [];
                    if (typeof editingTask.value.paused === 'undefined') editingTask.value.paused = false;
                    showTaskModal.value = true;
                };
                const confirmEditTask = () => {
                    if (!editingTask.value.name || !editingTask.value.url) return alert('任务名和 URL 不能为空');
                    config.value.tasks[editingTaskIndex.value] = { ...editingTask.value };
                    showTaskModal.value = false;
                };
                const removeTask = (idx) => { config.value.tasks.splice(idx, 1); selectedTaskIndices.value = []; };

                onMounted(() => {
                    const savedTheme = localStorage.getItem('theme');
                    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                        isDark.value = true; document.documentElement.classList.add('dark');
                    }
                    checkAuthSession();
                });

                return { 
                    isDark, currentTab, hasUnsavedChanges, toggleTheme, formatTime, formatLogTime,
                    isLoggedIn, isLoggingIn, loginForm, loggedInUser, doLogin, doLogout,
                    sysUsers, rootUsername, fetchUsers, saveUsers, addUser, removeUser,
                    config, logs, loadConfig, fetchLogs, clearLogs, saveConfig,
                    newChannel, addChannel, removeChannel, testChannel,
                    showChannelModal, editingChannel, openEditChannelModal, confirmEditChannel, testEditingChannel,
                    newTask, addTask, removeTask, toggleTaskPause, batchTogglePause,
                    showTaskModal, editingTask, openEditTaskModal, confirmEditTask,
                    selectedTaskIndices, selectAllTasks, showBatchModal, batchMode, batchNotifyChannels, openBatchChannelModal, confirmBatchAssign, batchRemoveTasks
                };
            }
        }).mount('#app');
    </script>
</body>
</html>
`;

// --- Web Crypto API 签名辅助函数 ---
async function createSessionToken(secret, text) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sign = await crypto.subtle.sign('HMAC', key, enc.encode(text));
    return btoa(String.fromCharCode(...new Uint8Array(sign)));
}

async function verifySessionToken(secret, token) {
    if (!token) return null;
    try {
        const parts = atob(decodeURIComponent(token)).split(':');
        if (parts.length !== 3) return null;
        const [user, ts, sign] = parts;
        if (Date.now() - parseInt(ts) > 604800000) return null;
        const expectedSign = await createSessionToken(secret, user + ':' + ts);
        return sign === expectedSign ? user : null;
    } catch(e) { return null; }
}

function getCookie(request, name) {
    const cookieString = request.headers.get('Cookie');
    if (!cookieString) return null;
    const cookies = cookieString.split(';');
    for (let c of cookies) {
        const [k, v] = c.trim().split('=');
        if (k === name) return v;
    }
    return null;
}

async function generateDingTalkSignature(secret, timestamp) {
    const signStr = timestamp + '\n' + secret;
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(signStr));
    return btoa(String.fromCharCode(...new Uint8Array(signature)));
}

async function generateLarkSignature(secret, timestamp) {
    const signStr = timestamp + '\n' + secret;
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(signStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const signature = await crypto.subtle.sign('HMAC', key, new Uint8Array(0));
    return btoa(String.fromCharCode(...new Uint8Array(signature)));
}

// --- Worker 核心路由引擎 ---
export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);
        const adminUser = env.ADMIN_USER || 'admin';
        const adminPass = env.ADMIN_PASS || 'admin';

        if (url.pathname === '/api/login' && request.method === 'POST') {
            const { user, pass } = await request.json();
            let authSuccess = false;
            
            if (user === adminUser && pass === adminPass) {
                authSuccess = true;
            } else {
                const kvUsers = await env.DB.get('SYSTEM_USERS', 'json') || [];
                if (kvUsers.some(u => u.username === user && u.password === pass)) authSuccess = true;
            }

            if (authSuccess) {
                const ts = Date.now().toString();
                const sign = await createSessionToken(adminPass, user + ':' + ts);
                const fullToken = btoa(user + ':' + ts + ':' + sign);
                return new Response('{"status":"ok"}', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Set-Cookie': 'KA_SESSION=' + encodeURIComponent(fullToken) + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800'
                    }
                });
            }
            return new Response('{"status":"error"}', { status: 401, headers: { 'Content-Type': 'application/json' } });
        }

        if (url.pathname === '/api/logout' && request.method === 'POST') {
            return new Response('{"status":"ok"}', { headers: { 'Content-Type': 'application/json', 'Set-Cookie': 'KA_SESSION=; Path=/; HttpOnly; Max-Age=0' } });
        }

        if (url.pathname.startsWith('/api/')) {
            const sessionCookie = getCookie(request, 'KA_SESSION');
            const tokenUser = await verifySessionToken(adminPass, sessionCookie);
            
            let isAuthValid = false;
            if (tokenUser === adminUser) {
                isAuthValid = true;
            } else if (tokenUser) {
                const kvUsers = await env.DB.get('SYSTEM_USERS', 'json') || [];
                if (kvUsers.some(u => u.username === tokenUser)) isAuthValid = true;
            }

            if (url.pathname === '/api/check-session') {
                return isAuthValid ? new Response(JSON.stringify({user: tokenUser}), { headers: { 'Content-Type': 'application/json' } }) : new Response('unauthorized', { status: 401 });
            }
            if (!isAuthValid) return new Response('{"error":"Session Expired"}', { status: 401, headers: { 'Content-Type': 'application/json' } });

            if (url.pathname === '/api/users') {
                if (request.method === 'GET') {
                    const kvUsers = await env.DB.get('SYSTEM_USERS', 'json') || [];
                    return new Response(JSON.stringify({ rootUser: adminUser, users: kvUsers }), { headers: { 'Content-Type': 'application/json' } });
                }
                if (request.method === 'POST') {
                    const usersPayload = await request.json();
                    await env.DB.put('SYSTEM_USERS', JSON.stringify(usersPayload));
                    return new Response('{"status":"ok"}', { headers: { 'Content-Type': 'application/json' } });
                }
            }

            if (url.pathname === '/api/test-channel' && request.method === 'POST') {
                const ch = await request.json();
                const testTime = new Date().toLocaleString('zh-CN', {timeZone: 'Asia/Shanghai'});
                const results = await sendNotifications([ch], "🔧 渠道配置连通性测试", `这是一条测试脉搏消息，如果您收到它，说明该通知渠道已成功接通！\n\n【测试时间】${testTime}`);
                const first = results[0];
                if (first && first.status === 'fulfilled') return new Response('{"status":"ok"}', { headers: { 'Content-Type': 'application/json' } });
                else return new Response(JSON.stringify({status: "error", message: first ? first.reason.message : "未执行发送"}), { headers: { 'Content-Type': 'application/json' } });
            }

            if (url.pathname === '/api/logs') {
                if (request.method === 'GET') {
                    const logs = await env.DB.get('SYSTEM_LOGS', 'json') || [];
                    return new Response(JSON.stringify(logs), { headers: { 'Content-Type': 'application/json' } });
                }
                if (request.method === 'DELETE') {
                    await env.DB.put('SYSTEM_LOGS', '[]');
                    return new Response('{"status":"ok"}', { headers: { 'Content-Type': 'application/json' } });
                }
            }

            if (url.pathname === '/api/config') {
                if (request.method === 'GET') {
                    const data = await env.DB.get('SYSTEM_CONFIG', 'json') || { tasks: [], channels: [] };
                    return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
                }
                if (request.method === 'POST') {
                    const body = await request.json();
                    await env.DB.put('SYSTEM_CONFIG', JSON.stringify(body));
                    return new Response('{"status":"ok"}', { headers: { 'Content-Type': 'application/json' } });
                }
            }
        }

        return new Response(UI_HTML, { headers: { 'Content-Type': 'text/html;charset=UTF-8' } });
    },

    async scheduled(event, env, ctx) {
        const config = await env.DB.get('SYSTEM_CONFIG', 'json');
        if (!config || !config.tasks || config.tasks.length === 0) return;

        let logsQueue = await env.DB.get('SYSTEM_LOGS', 'json') || [];
        const now = Date.now();
        let needsSaveConfig = false;
        let minuteLogs = [];

        for (let task of config.tasks) {
            // 已暂停的任务直接跳过探测、日志与通知
            if (task.paused) continue;

            const intervalMs = (task.interval || 5) * 60 * 1000;
            if (now - (task.lastCheck || 0) >= intervalMs) {
                task.lastCheck = now;
                needsSaveConfig = true;

                let isSuccess = false;
                let detailMsg = "";
                const startTs = Date.now();

                try {
                    const res = await fetch(task.url, { method: 'GET', headers: { 'User-Agent': 'Cloudflare-KeepAlive-Pro/1.4.0' }, cf: { cacheTtl: 0 } });
                    isSuccess = res.ok;
                    const rtt = Date.now() - startTs;
                    detailMsg = isSuccess ? `HTTP ${res.status} (${rtt}ms)` : `HTTP 状态异常: ${res.status}`;
                } catch (e) {
                    isSuccess = false; detailMsg = `网络或DNS异常: ${e.message}`;
                }

                minuteLogs.push({ time: now, taskName: task.name, status: isSuccess ? 'ok' : 'down', detail: detailMsg });

                const linkedChannels = config.channels.filter(c => task.notifyChannels.includes(c.name));
                const timeStr = new Date(now).toLocaleString('zh-CN', {timeZone: 'Asia/Shanghai'});

                if (!isSuccess) {
                    task.status = 'down';
                    await sendNotifications(linkedChannels, "🚨 站点保活失败", `【任务名称】${task.name}\n【监控网址】${task.url}\n【发生时间】${timeStr}\n【异常详情】${detailMsg}`);
                } else {
                    if (task.status === 'down') {
                        await sendNotifications(linkedChannels, "✅ 站点恢复正常", `【任务名称】${task.name}\n【监控网址】${task.url}\n【发生时间】${timeStr}\n【当前状态】已恢复正常访问`);
                    }
                    task.status = 'ok';
                }
            }
        }

        if (needsSaveConfig) await env.DB.put('SYSTEM_CONFIG', JSON.stringify(config));
        if (minuteLogs.length > 0) {
            logsQueue = [...minuteLogs, ...logsQueue].slice(0, 100);
            await env.DB.put('SYSTEM_LOGS', JSON.stringify(logsQueue));
        }
    }
};

async function sendNotifications(channels, title, message) {
    const promises = channels.map(async (ch) => {
        const combinedText = `${title}\n\n${message}`;
        let res;
        switch (ch.type) {
            case 'telegram': res = await fetch(`https://api.telegram.org/bot${ch.token}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: ch.chatId, text: combinedText }) }); break;
            case 'bark':
                let barkUrl = ch.url || 'https://api.day.app';
                if(barkUrl.endsWith('/')) barkUrl = barkUrl.slice(0, -1);
                res = await fetch(`${barkUrl}/${ch.token}`, { 
                    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, 
                    body: JSON.stringify({ title: title, body: message }) 
                }); 
                break;
            case 'pushplus': res = await fetch('https://www.pushplus.plus/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: ch.token, title: title, content: message, template: 'txt' }) }); break;
            case 'notifyx': res = await fetch(`https://www.notifyx.cn/api/v1/send/${ch.token}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: title, content: message }) }); break;
            case 'dingtalk':
                let dingUrl = ch.url;
                if (ch.secret) { const timestamp = Date.now().toString(); const sign = await generateDingTalkSignature(ch.secret, timestamp); dingUrl += (dingUrl.includes('?') ? '&' : '?') + `timestamp=${timestamp}&sign=${encodeURIComponent(sign)}`; }
                res = await fetch(dingUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ msgtype: 'text', text: { content: combinedText } }) }); break;
            case 'lark':
                let larkBody = { msg_type: 'text', content: { text: combinedText } };
                if (ch.secret) { const timestamp = Math.floor(Date.now() / 1000).toString(); const sign = await generateLarkSignature(ch.secret, timestamp); larkBody.timestamp = timestamp; larkBody.sign = sign; }
                res = await fetch(ch.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(larkBody) }); break;
            case 'webhook':
                const genericPayload = { text: combinedText, content: combinedText, msg_type: "text", title: title, message: message, desp: message };
                let customHeaders = { 'Content-Type': 'application/json' };
                if (ch.headers) { try { customHeaders = { ...customHeaders, ...JSON.parse(ch.headers) }; } catch (e) {} }
                res = await fetch(ch.url, { method: 'POST', headers: customHeaders, body: JSON.stringify(genericPayload) }); break;
            case 'resend': res = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${ch.token}` }, body: JSON.stringify({ from: ch.fromEmail, to: ch.toEmail, subject: title, text: message }) }); break;
            case 'gotify': const gotifyUrl = ch.url.endsWith('/') ? ch.url.slice(0, -1) : ch.url; res = await fetch(`${gotifyUrl}/message?token=${ch.token}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: title, message: message, priority: 5 }) }); break;
            case 'ntfy': const ntfyUrl = ch.url.endsWith('/') ? ch.url.slice(0, -1) : ch.url; res = await fetch(`${ntfyUrl}/${ch.topic}`, { method: 'POST', headers: { 'Title': encodeURIComponent(title) }, body: message }); break;
        }
        if (res && !res.ok) { const errText = await res.text().catch(() => 'No Error Body'); throw new Error(`HTTP ${res.status}: ${errText.substring(0, 150)}`); }
        return true;
    });
    return await Promise.allSettled(promises);
}