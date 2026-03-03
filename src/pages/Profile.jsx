import { useState, useEffect, useRef } from 'react'
import {
    User,
    Phone,
    Mail,
    MapPin,
    Calendar,
    Shield,
    CheckCircle,
    AlertCircle,
    Edit2,
    Camera,
    FileText,
    CreditCard,
    Briefcase,
    Upload,
    X
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { userAPI, scoreAPI, loansAPI } from '../services/api'
import './Profile.css'

function Profile() {
    const { user, updateUser } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [profileData, setProfileData] = useState(null)
    const [stats, setStats] = useState([])
    const [documents, setDocuments] = useState([
        { name: 'Aadhaar Card', status: 'verified', icon: <FileText size={20} /> },
        { name: 'PAN Card', status: 'verified', icon: <CreditCard size={20} /> },
        { name: 'Bank Statement', status: 'pending', icon: <FileText size={20} /> },
    ])
    const fileInputRef = useRef(null)

    // Form states
    const [editForm, setEditForm] = useState({
        name: '',
        email: '',
        location: '',
        occupation: '',
        avatar: null
    })

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                setLoading(true)
                // Fetch all required data in parallel
                const [userRes, scoreRes, loansRes] = await Promise.all([
                    userAPI.getProfile(),
                    scoreAPI.getScore(),
                    loansAPI.getMyLoans()
                ])

                if (userRes.success) {
                    setProfileData(userRes.user)
                    setEditForm({
                        name: userRes.user.name,
                        email: userRes.user.email,
                        location: userRes.user.location || '',
                        occupation: userRes.user.occupation || '',
                        avatar: userRes.user.avatar || null
                    })
                }

                // Calculate stats
                const joinDate = new Date(userRes.user.createdAt || Date.now())
                const monthDiff = (new Date().getFullYear() - joinDate.getFullYear()) * 12 + (new Date().getMonth() - joinDate.getMonth())
                const accountAge = monthDiff < 1 ? 'New Member' : `${monthDiff} months`

                setStats([
                    { label: 'Credit Score', value: scoreRes.score || 0, status: 'excellent' },
                    { label: 'Loans Taken', value: loansRes.loans ? loansRes.loans.length : 0, status: 'normal' },
                    { label: 'On-time Payments', value: '100%', status: 'excellent' }, // Mock for now
                    { label: 'Account Age', value: accountAge, status: 'normal' },
                ])

            } catch (error) {
                console.error('Failed to fetch profile data:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchProfileData()
    }, [])

    const handleSave = async () => {
        try {
            setSaving(true)
            const res = await userAPI.updateProfile(editForm)
            if (res.success) {
                setProfileData({ ...profileData, ...res.user, avatar: editForm.avatar })
                updateUser({ ...res.user, avatar: editForm.avatar }) // Update global context
                setIsEditing(false)
            }
        } catch (error) {
            console.error('Failed to update profile:', error)
        } finally {
            setSaving(false)
        }
    }

    const handleAvatarClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB')
                return
            }
            
            const reader = new FileReader()
            reader.onloadend = () => {
                setEditForm({ ...editForm, avatar: reader.result })
            }
            reader.readAsDataURL(file)
        }
    }

    const handleRemoveAvatar = async () => {
        setEditForm({ ...editForm, avatar: null })
        // If not in editing mode, save immediately
        if (!isEditing) {
            try {
                setSaving(true)
                const res = await userAPI.updateProfile({ ...editForm, avatar: null })
                if (res.success) {
                    setProfileData({ ...profileData, avatar: null })
                    updateUser({ ...profileData, avatar: null })
                }
            } catch (error) {
                console.error('Failed to remove avatar:', error)
            } finally {
                setSaving(false)
            }
        }
    }

    if (loading) {
        return (
            <div className="profile-page loading-state">
                <div className="spin rounded-full h-8 w-8 border-b-2 border-gold-500"></div>
            </div>
        )
    }

    return (
        <div className="profile-page">
                {/* Profile Header */}
                <div className="profile-header card">
                    <div className="profile-cover"></div>
                    <div className="profile-info">
                        <div className="profile-avatar">
                            {(editForm.avatar || profileData?.avatar) ? (
                                <img 
                                    src={editForm.avatar || profileData?.avatar} 
                                    alt="Profile" 
                                    className="avatar-image"
                                />
                            ) : (
                                <span>{profileData?.name?.charAt(0) || user?.name?.charAt(0) || 'U'}</span>
                            )}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                            <button className="avatar-edit" onClick={handleAvatarClick} title="Upload photo">
                                <Camera size={16} />
                            </button>
                            {(editForm.avatar || profileData?.avatar) && (
                                <button className="avatar-remove" onClick={handleRemoveAvatar} title="Remove photo">
                                    <X size={14} />
                                </button>
                            )}
                        </div>
                        <div className="profile-details">
                            <div className="profile-name-row">
                                <h2>{profileData?.name}</h2>
                                {profileData?.kycStatus === 'verified' && (
                                    <span className="verified-badge">
                                        <CheckCircle size={16} /> Verified
                                    </span>
                                )}
                            </div>
                            <p className="profile-occupation">
                                <Briefcase size={16} /> {profileData?.occupation || 'Occupation not set'} at Swiggy
                            </p>
                            <p className="profile-location">
                                <MapPin size={16} /> {profileData?.location || 'Location not set'}
                            </p>
                        </div>
                        <button
                            className="btn btn-secondary edit-profile-btn"
                            onClick={() => setIsEditing(!isEditing)}
                        >
                            <Edit2 size={16} /> {isEditing ? 'Cancel' : 'Edit Profile'}
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="profile-stats">
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-card card">
                            <span className="stat-label">{stat.label}</span>
                            <span className={`stat-value ${stat.status}`}>{stat.value}</span>
                        </div>
                    ))}
                </div>

                {/* Main Content */}
                <div className="profile-content">
                    {/* Personal Info */}
                    <div className="profile-section card">
                        <h3><User size={20} /> Personal Information</h3>
                        <div className="info-grid">
                            <div className="info-item">
                                <label>Full Name</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editForm.name}
                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    />
                                ) : (
                                    <span>{profileData?.name}</span>
                                )}
                            </div>
                            <div className="info-item">
                                <label><Phone size={14} /> Phone</label>
                                <span>{profileData?.phone}</span>
                            </div>
                            <div className="info-item">
                                <label><Mail size={14} /> Email</label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        value={editForm.email}
                                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                    />
                                ) : (
                                    <span>{profileData?.email}</span>
                                )}
                            </div>
                            <div className="info-item">
                                <label><MapPin size={14} /> Location</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editForm.location}
                                        onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                                    />
                                ) : (
                                    <span>{profileData?.location || 'Not Set'}</span>
                                )}
                            </div>
                            <div className="info-item">
                                <label><Briefcase size={14} /> Occupation</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editForm.occupation}
                                        onChange={(e) => setEditForm({ ...editForm, occupation: e.target.value })}
                                    />
                                ) : (
                                    <span>{profileData?.occupation || 'Not Set'}</span>
                                )}
                            </div>
                            <div className="info-item">
                                <label><Calendar size={14} /> Member Since</label>
                                <span>{new Date(profileData?.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                        {isEditing && (
                            <div className="edit-actions">
                                <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button className="btn btn-secondary" onClick={() => setIsEditing(false)} disabled={saving}>
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Documents */}
                    <div className="profile-section card">
                        <h3><Shield size={20} /> KYC Documents</h3>
                        <div className="documents-list">
                            {documents.map((doc, i) => (
                                <div key={i} className="document-item">
                                    <div className="doc-icon">{doc.icon}</div>
                                    <span className="doc-name">{doc.name}</span>
                                    <span className={`doc-status ${doc.status}`}>
                                        {doc.status === 'verified' ? (
                                            <><CheckCircle size={14} /> Verified</>
                                        ) : (
                                            <><AlertCircle size={14} /> Pending</>
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-secondary upload-doc-btn">
                            <FileText size={16} /> Upload Document
                        </button>
                    </div>
                </div>
            </div>
    )
}

export default Profile
