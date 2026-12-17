import { useEffect, useState } from 'react'
import {
  Tags,
  RefreshCw,
  Search,
  FolderOpen,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
} from 'lucide-react'
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../../services/adminService'

function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
  name: '',
  description: '',
  image: '',
})

function openAddForm() {
  setEditingCategory(null)

  setFormData({
    name: '',
    description: '',
    image: '',
  })

  setShowForm(true)
}

function openEditForm(category) {
  setEditingCategory(category)

  setFormData({
    name: category.name || '',
    description: category.description || '',
    image: category.image || '',
  })

  setShowForm(true)
}

function closeForm() {
  setShowForm(false)
  setEditingCategory(null)
}
async function handleSubmit(e) {
  e.preventDefault()

  if (!formData.name.trim()) {
    alert('Please enter a category name.')
    return
  }

  try {
    setSaving(true)
    setError('')

    if (editingCategory) {
      await updateCategory(editingCategory.id, formData)
    } else {
      await createCategory(formData)
    }

    closeForm()
    await loadCategories()
  } catch (err) {
    console.error('Error saving category:', err)
    setError('Unable to save category. Please try again.')
  } finally {
    setSaving(false)
  }
}
async function handleDelete(category) {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${category.name}"?`
  )

  if (!confirmed) return

  try {
    setError('')
    await deleteCategory(category.id)
    await loadCategories()
  } catch (err) {
    console.error('Error deleting category:', err)
    setError('Unable to delete category. Please try again.')
  }
}
  async function loadCategories() {
    try {
      setLoading(true)
      setError('')

      const data = await getAllCategories()
      setCategories(data)
    } catch (err) {
      console.error('Error loading categories:', err)
      setError('Unable to load categories.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const filteredCategories = categories.filter((category) =>
    category.name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">
            Categories Management
          </h2>
          <p className="text-sm text-[#737782] mt-1">
            View and organize marketplace product categories.
          </p>
        </div>

        <div className="flex items-center gap-3">
  <button
    onClick={loadCategories}
    disabled={loading}
    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF0] text-sm font-medium hover:bg-gray-50"
  >
    <RefreshCw size={16} />
    Refresh
  </button>

  <button
    onClick={openAddForm}
    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5425B5] text-white text-sm font-medium hover:bg-[#432095]"
  >
    <Plus size={16} />
    Add Category
  </button>
</div>
      </div>

{showForm && (
  <div className="bg-white border border-[#E8EAF0] rounded-2xl p-6">
    <div className="flex items-center justify-between mb-5">
      <h3 className="text-lg font-bold text-[#202124]">
        {editingCategory ? 'Edit Category' : 'Add New Category'}
      </h3>

      <button
        onClick={closeForm}
        className="p-2 rounded-lg hover:bg-gray-100"
      >
        <X size={18} />
      </button>
    </div>

    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">
          Category Name *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          placeholder="e.g. Electronics"
          required
          className="w-full px-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Describe this category..."
          rows={3}
          className="w-full px-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Image URL
        </label>
        <input
          type="url"
          value={formData.image}
          onChange={(e) =>
            setFormData({ ...formData, image: e.target.value })
          }
          placeholder="Paste an image URL..."
          className="w-full px-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={closeForm}
          className="px-5 py-2.5 rounded-xl border border-[#E8EAF0] text-sm font-medium"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5425B5] text-white text-sm font-medium disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? 'Saving...' : editingCategory ? 'Save Changes' : 'Create Category'}
        </button>
      </div>
    </form>
  </div>
)}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E8EAF0] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#737782]">Total Categories</p>
            <div className="p-2 rounded-xl bg-purple-50 text-[#5425B5]">
              <Tags size={19} />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-[#202124] mt-3">
            {loading ? '...' : categories.length}
          </h3>
        </div>

        <div className="bg-white border border-[#E8EAF0] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#737782]">Matching Categories</p>
            <div className="p-2 rounded-xl bg-orange-50 text-[#FF8A35]">
              <FolderOpen size={19} />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-[#202124] mt-3">
            {loading ? '...' : filteredCategories.length}
          </h3>
        </div>
      </div>

      <div className="bg-white border border-[#E8EAF0] rounded-2xl p-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
          />
        </div>

        <div className="mt-6">
          {loading ? (
            <p className="text-center py-12 text-[#737782]">
              Loading categories...
            </p>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 mb-3">{error}</p>
              <button
                onClick={loadCategories}
                className="text-[#5425B5] font-medium"
              >
                Try again
              </button>
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="text-center py-12">
              <FolderOpen
                size={40}
                className="mx-auto text-gray-300 mb-3"
              />
              <p className="font-medium text-[#202124]">
                No categories found
              </p>
              <p className="text-sm text-[#737782] mt-1">
                Categories stored in your database will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="border border-[#E8EAF0] rounded-xl p-4 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center overflow-hidden">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Tags size={22} className="text-[#5425B5]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
  <h3 className="font-semibold text-[#202124] truncate">
    {category.name || 'Unnamed category'}
  </h3>

  <p className="text-xs text-[#737782] truncate">
    {category.description || 'No description'}
  </p>
</div>

<div className="flex items-center gap-1">
  <button
    onClick={() => openEditForm(category)}
    title="Edit category"
    className="p-2 rounded-lg text-[#5425B5] hover:bg-purple-50"
  >
    <Pencil size={16} />
  </button>

  <button
    onClick={() => handleDelete(category)}
    title="Delete category"
    className="p-2 rounded-lg text-red-500 hover:bg-red-50"
  >
    <Trash2 size={16} />
  </button>
</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CategoriesPage