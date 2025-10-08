function Seo({ formData, setFormData ,handleSave}: any) {
  console.log(formData, 'formData');



  return (
    <div className="p-6 w-full bg-white rounded-xl shadow-sm space-y-5">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Meta Title
        </label>
        <input
          type="text"
          placeholder="Enter meta title"
          value={formData.seo.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              seo: { ...formData.seo, title: e.target.value },
            })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Meta Description
        </label>
        <textarea
          placeholder="Enter meta description"
          value={formData.seo.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              seo: { ...formData.seo, description: e.target.value },
            })
          }
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Keywords */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          SEO Keywords
        </label>
        <input
          type="text"
          placeholder="Enter keywords separated by commas"
          value={formData.seo.keywords}
          onChange={(e) =>
            setFormData({
              ...formData,
              seo: { ...formData.seo, keywords: e.target.value },
            })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Tax code */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tax Code
        </label>
        <input
          type="text"
          placeholder="Enter tax code"
          value={formData.taxCode}
          onChange={(e) =>
            setFormData({
              ...formData,
              taxCode: e.target.value,
            })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Active & Published */}
      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2 text-gray-700">
          <input
            type="checkbox"
            checked={formData.seo.active}
            onChange={(e) =>
              setFormData({
                ...formData,
                seo: { ...formData.seo, active: e.target.checked },
              })
            }
            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
          />
          <span>Active Product</span>
        </label>

        <label className="flex items-center space-x-2 text-gray-700">
          <input
            type="checkbox"
            checked={formData.seo.published}
            onChange={(e) =>
              setFormData({
                ...formData,
                seo: { ...formData.seo, published: e.target.checked },
              })
            }
            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
          />
          <span>Published</span>
        </label>
      </div>

      {/* Publish date */}
      {formData.seo.published && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Publish Date
          </label>
          <input
            type="datetime-local"
            value={formData.publishedAt} // publishedAt in formData root
            onChange={(e) =>
              setFormData({
                ...formData,
                publishedAt: e.target.value,
              })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      )}

      {/* Save button */}
      <div className="pt-4">
        <button
          type="button"
          onClick={handleSave}
          className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default Seo;
