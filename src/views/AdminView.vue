<template>
  <section class="admin-page">
    <header class="admin-header">
      <div>
        <p class="eyebrow">内容工作区</p>
        <h1>{{ activeLabel }}管理</h1>
        <p>管理文章、项目和技能，保存后同步数据库。</p>
      </div>
      <el-button type="primary" @click="openCreate">新建{{ activeLabel }}</el-button>
    </header>

    <div class="metric-strip">
      <div><strong>{{ posts.length }}</strong><span>文章</span></div>
      <div><strong>{{ projects.length }}</strong><span>项目</span></div>
      <div><strong>{{ skills.length }}</strong><span>技能</span></div>
      <div><strong>{{ publishedCount }}</strong><span>公开内容</span></div>
    </div>

    <el-tabs v-model="active" class="admin-tabs" @tab-change="loadCurrent">
      <el-tab-pane label="文章管理" name="posts">
        <div class="admin-search">
          <el-input v-model="postKeyword" clearable aria-label="搜索文章" placeholder="搜索标题、摘要、分类或标签" />
          <el-button :disabled="!postKeyword" @click="postKeyword = ''">重置</el-button>
          <span role="status">共 {{ posts.length }} 篇，匹配 {{ filteredPosts.length }} 篇</span>
        </div>
        <el-table :data="filteredPosts" v-loading="loading" :empty-text="postKeyword.trim() ? '没有找到匹配的文章，请更换关键词或重置搜索' : '暂无文章，点击右上角新建'">
          <el-table-column prop="title" label="标题" min-width="220" />
          <el-table-column prop="category" label="分类" width="120" />
          <el-table-column prop="status" label="状态" width="110">
            <template #default="{ row }"><el-tag :type="row.status === 'PUBLISHED' ? 'success' : row.status === 'OFFLINE' ? 'info' : 'warning'">{{ statusText[row.status] }}</el-tag></template>
          </el-table-column>
          <el-table-column prop="viewCount" label="阅读" width="80" />
          <el-table-column label="操作" width="280" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
              <el-button v-if="row.status !== 'PUBLISHED'" link type="success" @click="changePostStatus(row, true)">发布</el-button>
              <el-button v-else link @click="changePostStatus(row, false)">下线</el-button>
              <el-button link type="danger" @click="removeItem(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="项目管理" name="projects">
        <p class="sort-hint" role="status">{{ ordering ? '正在保存顺序…' : '拖动左侧手柄调整顺序，松开后自动保存；也可使用上下箭头。' }}</p>
        <el-table :data="projects" row-key="id" v-loading="loading || ordering" empty-text="暂无项目" @dragover.prevent @drop.prevent="dropProject">
          <el-table-column label="排序" width="130">
            <template #default="{ row, $index }">
              <button class="drag-handle" :draggable="!ordering" :disabled="ordering" :aria-label="`拖动排序：${row.name}`" @dragstart="startDrag($event, row.id)" @dragend="draggedId = null">⠿</button>
              <span>{{ $index + 1 }}</span>
              <button class="order-arrow" :disabled="ordering || $index === 0" :aria-label="`上移：${row.name}`" @click="moveProject($index, $index - 1)">↑</button>
              <button class="order-arrow" :disabled="ordering || $index === projects.length - 1" :aria-label="`下移：${row.name}`" @click="moveProject($index, $index + 1)">↓</button>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="项目名称" min-width="180" />
          <el-table-column prop="techStack" label="技术栈" min-width="220" show-overflow-tooltip />
          <el-table-column label="展示状态" width="110"><template #default="{ row }"><el-tag :type="row.published ? 'success' : 'info'">{{ row.published ? '公开' : '隐藏' }}</el-tag></template></el-table-column>
          <el-table-column label="精选" width="80"><template #default="{ row }">{{ row.featured ? '是' : '否' }}</template></el-table-column>
          <el-table-column label="操作" width="160" fixed="right"><template #default="{ row }"><el-button link type="primary" @click="openEdit(row)">编辑</el-button><el-button link type="danger" @click="removeItem(row)">删除</el-button></template></el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="技能管理" name="skills">
        <el-table :data="skills" v-loading="loading" empty-text="暂无技能">
          <el-table-column prop="name" label="技能" min-width="160" />
          <el-table-column prop="category" label="分类" width="140" />
          <el-table-column label="熟练度" min-width="220"><template #default="{ row }"><el-progress :percentage="row.level || 0" /></template></el-table-column>
          <el-table-column prop="sortNo" label="排序" width="80" />
          <el-table-column label="操作" width="160" fixed="right"><template #default="{ row }"><el-button link type="primary" @click="openEdit(row)">编辑</el-button><el-button link type="danger" @click="removeItem(row)">删除</el-button></template></el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <el-dialog v-model="dialogVisible" :title="`${editingId ? '编辑' : '新建'}${activeLabel}`" :width="active === 'posts' ? 'min(1200px, 96vw)' : 'min(720px, 92vw)'" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <template v-if="active === 'posts'">
          <div class="form-grid"><el-form-item label="文章标题" prop="title"><el-input v-model="form.title" /></el-form-item><el-form-item label="文章标识" prop="slug"><el-input v-model="form.slug" placeholder="例如 fastapi-guide" /></el-form-item></div>
          <div class="form-grid"><el-form-item label="分类"><el-input v-model="form.category" /></el-form-item><el-form-item label="标签"><el-input v-model="form.tags" placeholder="Python,FastAPI,MySQL" /></el-form-item></div>
          <el-form-item label="摘要"><el-input v-model="form.summary" type="textarea" :rows="3" /></el-form-item>
          <el-form-item label="Markdown 正文"><MarkdownEditor v-model="form.contentMd" @imported="onMarkdownImported" /></el-form-item>
          <el-checkbox v-model="form.featured">设为精选文章</el-checkbox>
        </template>
        <template v-else-if="active === 'projects'">
          <div class="form-grid"><el-form-item label="项目名称" prop="name"><el-input v-model="form.name" /></el-form-item><el-form-item label="项目标识"><el-input v-model="form.slug" /></el-form-item></div>
          <el-form-item label="技术栈"><el-input v-model="form.techStack" placeholder="Python 3.12, FastAPI 3, MySQL 8" /></el-form-item>
          <el-form-item label="项目简介"><el-input v-model="form.summary" type="textarea" :rows="3" /></el-form-item>
          <div class="form-grid"><el-form-item label="开始日期"><el-date-picker v-model="form.startDate" value-format="YYYY-MM-DD" type="date" /></el-form-item><el-form-item label="结束日期"><el-date-picker v-model="form.endDate" value-format="YYYY-MM-DD" type="date" placeholder="留空表示至今" /></el-form-item></div>
          <el-form-item label="项目职责与亮点"><el-input v-model="form.content" type="textarea" :rows="6" /></el-form-item>
          <div class="form-grid"><el-form-item label="仓库地址"><el-input v-model="form.repoUrl" /></el-form-item><el-form-item label="演示地址"><el-input v-model="form.demoUrl" /></el-form-item></div>
          <el-checkbox v-model="form.published">公开展示</el-checkbox><el-checkbox v-model="form.featured">精选项目</el-checkbox>
        </template>
        <template v-else>
          <div class="form-grid"><el-form-item label="技能名称" prop="name"><el-input v-model="form.name" /></el-form-item><el-form-item label="技能分类"><el-input v-model="form.category" /></el-form-item></div>
          <el-form-item label="熟练度"><el-slider v-model="form.level" show-input /></el-form-item>
          <el-form-item label="能力说明"><el-input v-model="form.description" type="textarea" :rows="4" /></el-form-item>
          <el-form-item label="排序"><el-input-number v-model="form.sortNo" :min="0" /></el-form-item>
          <el-checkbox v-model="form.published">公开展示</el-checkbox>
        </template>
      </el-form>
      <template #footer><el-button @click="dialogVisible=false">取消</el-button><el-button type="primary" :loading="saving" @click="save(false)">{{ active === 'posts' ? '保存内容' : '保存' }}</el-button><el-button v-if="active === 'posts'" type="success" :loading="saving" @click="save(true)">保存并发布</el-button></template>
    </el-dialog>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/admin'
import MarkdownEditor from '@/components/MarkdownEditor.vue'
function onMarkdownImported(document) {
  if (!form.title) form.title = document.title.slice(0, 120)
  if (!form.slug) form.slug = `article-${Date.now()}`
}

const props = defineProps({ section: { type: String, default: 'posts' } })
const active=ref(props.section), loading=ref(false), saving=ref(false), dialogVisible=ref(false), editingId=ref(null), formRef=ref()
const posts=ref([]), projects=ref([]), skills=ref([])
const ordering = ref(false)
const draggedId = ref(null)
function startDrag(event, id) {
  if (ordering.value) { event.preventDefault(); return }
  draggedId.value = id
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', String(id))
}
function dropProject(event) {
  if (ordering.value || draggedId.value === null) return
  const row = event.target.closest('tr.el-table__row')
  if (!row) return
  const target = Array.from(row.parentElement.children).indexOf(row)
  const source = projects.value.findIndex(item => item.id === draggedId.value)
  draggedId.value = null
  moveProject(source, target)
}
async function moveProject(from, to) {
  if (ordering.value || from < 0 || to < 0 || to >= projects.value.length || from === to) return
  const previous = [...projects.value]
  const next = [...previous]
  next.splice(to, 0, next.splice(from, 1)[0])
  projects.value = next
  ordering.value = true
  try {
    await api.reorderProjects(next.map(item => item.id))
    ElMessage.success('项目顺序已保存')
  } catch {
    projects.value = previous
  } finally { ordering.value = false }
}
const postKeyword = ref('')
const filteredPosts = computed(() => {
  const keyword = postKeyword.value.trim().toLocaleLowerCase()
  if (!keyword) return posts.value
  return posts.value.filter(post => [post.title, post.summary, post.category, post.tags]
    .some(value => String(value ?? '').toLocaleLowerCase().includes(keyword)))
})
const form=reactive({})
const statusText={DRAFT:'草稿',PUBLISHED:'已发布',OFFLINE:'已下线'}
const activeLabel=computed(()=>({posts:'文章',projects:'项目',skills:'技能'}[active.value]))
const publishedCount=computed(()=>posts.value.filter(i=>i.status==='PUBLISHED').length+projects.value.filter(i=>i.published).length+skills.value.filter(i=>i.published).length)
const rules=computed(()=>active.value==='posts'?{title:[{required:true,message:'请输入标题',trigger:'blur'}],slug:[{required:true,message:'请输入文章标识',trigger:'blur'}]}:{name:[{required:true,message:`请输入${activeLabel.value}名称`,trigger:'blur'}]})
const defaults=()=>active.value==='posts'?{title:'',slug:'',summary:'',category:'',tags:'',contentMd:'',contentHtml:'',featured:false}:active.value==='projects'?{name:'',slug:'',summary:'',content:'',techStack:'',repoUrl:'',demoUrl:'',published:true,featured:false}:{name:'',category:'',level:70,description:'',sortNo:0,published:true}
const resetForm=(data={})=>{Object.keys(form).forEach(k=>delete form[k]);Object.assign(form,defaults(),JSON.parse(JSON.stringify(data)))}
async function loadAll(){loading.value=true;try{[posts.value,projects.value,skills.value]=await Promise.all([api.listAdminPosts(),api.listAdminProjects(),api.listAdminSkills()])}catch(error){posts.value=[];projects.value=[];skills.value=[]}finally{loading.value=false}}
const loadCurrent=()=>loadAll()
function openCreate(){editingId.value=null;resetForm();dialogVisible.value=true}
function openEdit(row){editingId.value=row.id;resetForm(row);dialogVisible.value=true}
async function save(publish=false){
  if(saving.value)return
  if(active.value === 'posts' && new TextEncoder().encode(form.contentMd || '').length > 60 * 1024) return ElMessage.warning('正文超过 60 KB，请拆分为多篇文章后保存')
  await formRef.value.validate()
  saving.value=true
  try{
    const map={posts:[api.createPost,api.updatePost],projects:[api.createProject,api.updateProject],skills:[api.createSkill,api.updateSkill]}
    const [create,update]=map[active.value]
    const result=editingId.value?await update(editingId.value,{...form}):await create({...form})
    editingId.value=result.id
    if(publish && active.value==='posts')await api.publishPost(result.id)
    ElMessage.success(publish?'文章已保存并发布':'保存成功')
    dialogVisible.value=false
    await loadAll()
  }finally{saving.value=false}
}
async function changePostStatus(row,publish){publish?await api.publishPost(row.id):await api.offlinePost(row.id);ElMessage.success(publish?'文章已发布':'文章已下线');await loadAll()}
async function removeItem(row){await ElMessageBox.confirm(`确定删除“${row.title||row.name}”吗？删除后不可恢复。`,'删除确认',{type:'warning'});const fn={posts:api.deletePost,projects:api.deleteProject,skills:api.deleteSkill}[active.value];await fn(row.id);ElMessage.success('删除成功');await loadAll()}
onMounted(loadAll)
</script>

<style scoped>
.sort-hint{font-size:13px;color:#806f63;margin:12px 0}
.drag-handle,.order-arrow{background:transparent;border:0;padding:5px;color:#96603d;cursor:pointer}
.drag-handle{cursor:grab;font-size:22px;vertical-align:middle}.drag-handle:active{cursor:grabbing}
.order-arrow:disabled{opacity:.3;cursor:default}

.admin-search{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:18px 0}.admin-search .el-input{flex:1;min-width:200px;max-width:500px}.admin-search span{color:#657d8f;font-size:14px}
.admin-tabs :deep(.el-tabs__header){display:none}

.admin-page{max-width:1180px;margin:0 auto;padding:28px 18px 56px}.admin-header{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:22px}.admin-header h1{margin:4px 0 8px;font-size:30px;color:#2f241f}.admin-header p{margin:0;color:#776861}.eyebrow{font-size:12px;font-weight:700;color:#b45f2d!important}.metric-strip{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #eadfd8;background:#fff;margin-bottom:22px}.metric-strip div{padding:18px 22px;border-right:1px solid #eadfd8}.metric-strip div:last-child{border:0}.metric-strip strong{display:block;font-size:26px;color:#2f241f}.metric-strip span{font-size:13px;color:#8b7970}.admin-tabs{background:#fff;border:1px solid #eadfd8;padding:8px 20px 20px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:720px){.admin-header{align-items:flex-start;flex-direction:column}.metric-strip{grid-template-columns:repeat(2,1fr)}.metric-strip div:nth-child(2){border-right:0}.form-grid{grid-template-columns:1fr}}
</style>





