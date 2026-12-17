import { useContext, useState, useEffect } from 'react'
import {
  User,
  Store,
  Save,
  Settings,
} from 'lucide-react'
import { AuthContext } from '../../context/AuthContext'
import {
  getMarketplaceSettings,
  updateMarketplaceSettings,
} from '../../services/adminService'

function SettingsPage() {
  const { currentUser, userProfile } = useContext(AuthContext)

  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)

  const [profileData, setProfileData] = useState({
    fullName: userProfile?.fullName || '',
    email: currentUser?.email || '',
  })

  const [marketplaceData, setMarketplaceData] = useState({
    marketplaceName: 'Vendora',
    tagline: 'Discover. Connect. Trade.',
    contactEmail: '',
    contactPhone: '',
    location: 'Uganda',
  })

  const [preferencesData, setPreferencesData] = useState({
    maintenanceMode: false,
    allowCustomerRegistration: true,
    allowSellerRegistration: true,
    requireProductApproval: false,
  })
  useEffect(() => {
  async function loadSettings() {
    try {
      const settings = await getMarketplaceSettings()

      if (settings) {
        setMarketplaceData((previous) => ({
          ...previous,
          ...settings,
        }))

        setPreferencesData((previous) => ({
          ...previous,
          ...settings,
        }))
      }
    } catch (error) {
      console.error('Error loading marketplace settings:', error)
    }
  }

  loadSettings()
}, [])

async function handleSaveMarketplace() {
  try {
    setSaving(true)

    await updateMarketplaceSettings(marketplaceData)

    alert('Marketplace settings saved successfully!')
  } catch (error) {
    console.error('Error saving marketplace settings:', error)
    alert('Failed to save marketplace settings.')
  } finally {
    setSaving(false)
  }
}
async function handleSavePreferences() {
  try {
    
    setSaving(true)

    await updateMarketplaceSettings(preferencesData)

    alert('Platform preferences saved successfully!')
  } catch (error) {
    console.error('Error saving platform preferences:', error)
    alert('Failed to save platform preferences.')
  } finally {
    setSaving(false)
  }
}

  return (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-[#202124]">
        Admin Settings
      </h2>
      <p className="text-sm text-[#737782] mt-1">
        Manage your administrator profile and marketplace settings.
      </p>
    </div>

    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => setActiveTab('profile')}
        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium ${
          activeTab === 'profile'
            ? 'bg-[#5425B5] text-white'
            : 'bg-white border border-[#E8EAF0] text-[#737782]'
        }`}
      >
        <User size={17} />
        Admin Profile
      </button>

      <button
        onClick={() => setActiveTab('marketplace')}
        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium ${
          activeTab === 'marketplace'
            ? 'bg-[#5425B5] text-white'
            : 'bg-white border border-[#E8EAF0] text-[#737782]'
        }`}
      >
        <Store size={17} />
        Marketplace
      </button>

      <button
        onClick={() => setActiveTab('preferences')}
        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium ${
          activeTab === 'preferences'
            ? 'bg-[#5425B5] text-white'
            : 'bg-white border border-[#E8EAF0] text-[#737782]'
        }`}
      >
        <Settings size={17} />
        Preferences
      </button>
    </div>

    <div className="bg-white border border-[#E8EAF0] rounded-2xl p-6">
      {activeTab === 'profile' && (
  <div className="space-y-6">
    <div>
      <h3 className="text-lg font-bold text-[#202124]">
        Administrator Profile
      </h3>
      <p className="text-sm text-[#737782] mt-1">
        View and manage your administrator information.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div>
        <label className="block text-sm font-medium mb-2">
          Full Name
        </label>
        <input
          type="text"
          value={profileData.fullName}
          onChange={(e) =>
            setProfileData({
              ...profileData,
              fullName: e.target.value,
            })
          }
          className="w-full px-4 py-3 border border-[#E8EAF0] rounded-xl outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Email Address
        </label>
        <input
          type="email"
          value={profileData.email}
          disabled
          className="w-full px-4 py-3 border border-[#E8EAF0] rounded-xl bg-gray-50 text-gray-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Account Role
        </label>
        <input
          type="text"
          value="Administrator"
          disabled
          className="w-full px-4 py-3 border border-[#E8EAF0] rounded-xl bg-gray-50 text-gray-500"
        />
      </div>
    </div>

    <button
      disabled
      className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#5425B5] text-white text-sm font-medium opacity-50 cursor-not-allowed"
    >
      <Save size={17} />
      Save Profile
    </button>

    <p className="text-xs text-[#737782]">
      Profile saving will be enabled after we connect the update service.
    </p>
  </div>
)}

      {activeTab === 'marketplace' && (
  <div>
    <h3 className="text-lg font-bold text-[#202124]">
      Marketplace Configuration
    </h3>

    <p className="text-sm text-[#737782] mt-1 mb-6">
      Manage Vendora's public marketplace information.
    </p>

    <div className="space-y-5 max-w-2xl">
      <div>
        <label className="block text-sm font-medium text-[#202124] mb-2">
          Marketplace Name
        </label>
        <input
          type="text"
          value={marketplaceData.marketplaceName}
          onChange={(e) =>
            setMarketplaceData({
              ...marketplaceData,
              marketplaceName: e.target.value,
            })
          }
          className="w-full border border-[#E8EAF0] rounded-xl px-4 py-3 outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#202124] mb-2">
          Tagline
        </label>
        <input
          type="text"
          value={marketplaceData.tagline}
          onChange={(e) =>
            setMarketplaceData({
              ...marketplaceData,
              tagline: e.target.value,
            })
          }
          className="w-full border border-[#E8EAF0] rounded-xl px-4 py-3 outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#202124] mb-2">
          Contact Email
        </label>
        <input
          type="email"
          value={marketplaceData.contactEmail}
          onChange={(e) =>
            setMarketplaceData({
              ...marketplaceData,
              contactEmail: e.target.value,
            })
          }
          placeholder="support@vendora.ug"
          className="w-full border border-[#E8EAF0] rounded-xl px-4 py-3 outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#202124] mb-2">
          Contact Phone
        </label>
        <input
          type="tel"
          value={marketplaceData.contactPhone}
          onChange={(e) =>
            setMarketplaceData({
              ...marketplaceData,
              contactPhone: e.target.value,
            })
          }
          placeholder="+256..."
          className="w-full border border-[#E8EAF0] rounded-xl px-4 py-3 outline-none focus:border-[#5425B5]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#202124] mb-2">
          Operating Location
        </label>
        <input
          type="text"
          value={marketplaceData.location}
          onChange={(e) =>
            setMarketplaceData({
              ...marketplaceData,
              location: e.target.value,
            })
          }
          className="w-full border border-[#E8EAF0] rounded-xl px-4 py-3 outline-none focus:border-[#5425B5]"
        />
      </div>

     <button
  type="button"
  onClick={handleSaveMarketplace}
  disabled={saving}
  className="flex items-center gap-2 bg-[#5425B5] text-white px-5 py-3 rounded-xl hover:bg-[#431C91] transition disabled:opacity-60"
>
  <Save size={18} />
  {saving ? 'Saving...' : 'Save Marketplace Settings'}
</button>

      <p className="text-xs text-[#737782]">
        Saving will be enabled once we connect these settings to Firestore.
      </p>
    </div>
  </div>
)}

      {activeTab === 'preferences' && (
  <div>
    <h3 className="text-lg font-bold text-[#202124]">
      Platform Preferences
    </h3>

    <p className="text-sm text-[#737782] mt-1 mb-6">
      Configure how the Vendora marketplace operates.
    </p>

    <div className="space-y-6 max-w-2xl">

      {[
        {
          key: 'maintenanceMode',
          title: 'Maintenance Mode',
          description: 'Temporarily restrict access to the marketplace for maintenance.',
        },
        {
          key: 'allowCustomerRegistration',
          title: 'Customer Registration',
          description: 'Allow new customers to create Vendora accounts.',
        },
        {
          key: 'allowSellerRegistration',
          title: 'Seller Registration',
          description: 'Allow new individual and business sellers to register.',
        },
        {
          key: 'requireProductApproval',
          title: 'Product Approval',
          description: 'Require administrator approval before new products become publicly visible.',
        },
      ].map((preference) => (
        <div
          key={preference.key}
          className="flex items-center justify-between gap-4 border-b border-[#E8EAF0] pb-5"
        >
          <div>
            <h4 className="font-semibold text-[#202124]">
              {preference.title}
            </h4>
            <p className="text-sm text-[#737782] mt-1">
              {preference.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setPreferencesData((previous) => ({
                ...previous,
                [preference.key]: !previous[preference.key],
              }))
            }
            className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${
              preferencesData[preference.key]
                ? 'bg-[#5425B5]'
                : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                preferencesData[preference.key]
                  ? 'translate-x-7'
                  : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}

      <button
  type="button"
  onClick={handleSavePreferences}
  disabled={saving}
  className="flex items-center gap-2 bg-[#5425B5] text-white px-5 py-3 rounded-xl hover:bg-[#431C91] transition disabled:opacity-60"
>
  <Save size={18} />
  {saving ? 'Saving...' : 'Save Preferences'}
</button>

      <p className="text-xs text-[#737782]">
        These preferences are currently temporary and will reset when the page reloads.
        We'll connect them to Firestore before they control the live marketplace.
      </p>

    </div>
  </div>
)}
    </div>
  </div>
)
}

export default SettingsPage