import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Check, Mail, MapPin, Phone, User, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteInfo';

function getInitials(name) {
  const parts = (name || 'LW').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] || 'LW').slice(0, 2).toUpperCase();
}

export default function EditProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(() => {
    try {
      return {
        name: sessionStorage.getItem('lw_user_name') || 'Living Well Client',
        email: sessionStorage.getItem('lw_user_email') || BUSINESS_INFO.email,
        phone: sessionStorage.getItem('lw_user_phone') || '',
        address: sessionStorage.getItem('lw_user_address') || '',
        avatarUrl: sessionStorage.getItem('lw_user_avatar') || ''
      };
    } catch {
      return {
        name: 'Living Well Client',
        email: BUSINESS_INFO.email,
        phone: '',
        address: '',
        avatarUrl: ''
      };
    }
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatarUrl: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      sessionStorage.setItem('lw_user_name', form.name.trim());
      sessionStorage.setItem('lw_user_email', form.email.trim());
      sessionStorage.setItem('lw_user_phone', form.phone.trim());
      sessionStorage.setItem('lw_user_address', form.address.trim());
      if (form.avatarUrl) {
        sessionStorage.setItem('lw_user_avatar', form.avatarUrl);
      } else {
        sessionStorage.removeItem('lw_user_avatar');
      }
      window.dispatchEvent(new Event('lw-profile-updated'));
    } catch {
      // ignore storage errors
    }

    navigate('/profile', { state: { savedMsg: 'Profile updated successfully.' } });
  };

  return (
    <div className="pb-8">
      <section className="px-5 pt-5 pb-3 text-center">
        <h1 className="font-head text-[23px] leading-tight text-[#1e2d2b]">Edit Profile</h1>
        <p className="text-[12.5px] text-[#526360] mt-0.5">
          Update your photo, mobile number, and address
        </p>
      </section>

      <div className="px-4">
        <form
          onSubmit={handleSave}
          noValidate
          className="rounded-3xl bg-white border border-[#134e4a]/12 p-4 shadow-xs space-y-3"
        >
          {/* Profile Picture Editor */}
          <div className="flex flex-col items-center pb-2">
            <div className="relative">
              {form.avatarUrl ? (
                <img
                  src={form.avatarUrl}
                  alt={form.name}
                  className="w-20 h-20 rounded-full object-cover object-top ring-4 ring-[#dcebe3] border border-[#134e4a]/15 shadow-xs"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-[#134e4a] ring-4 ring-[#dcebe3] flex items-center justify-center text-white font-bold text-2xl shadow-xs">
                  {getInitials(form.name)}
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white border border-[#134e4a]/20 shadow-sm flex items-center justify-center text-[#134e4a] hover:bg-[#f7f6f2] transition cursor-pointer"
                title="Change Profile Picture"
                aria-label="Change Profile Picture"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-3 mt-2 text-[11.5px]">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="font-semibold text-[#134e4a] hover:underline cursor-pointer"
              >
                Change Photo
              </button>
              {form.avatarUrl && (
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, avatarUrl: '' }))}
                  className="font-medium text-red-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#1e2d2b] mb-1">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#134e4a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#1e2d2b] mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#134e4a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#1e2d2b] mb-1">
              Mobile Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#134e4a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="(732) 555-0199"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#1e2d2b] mb-1">
              Address
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#134e4a] absolute left-3.5 top-3" />
              <textarea
                name="address"
                rows={2}
                value={form.address}
                onChange={handleChange}
                placeholder="Street, City, State, ZIP"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#134e4a]/15 bg-[#f7f6f2]/70 text-[13.5px] text-[#1e2d2b] focus:outline-none focus:border-[#134e4a] resize-y"
              />
            </div>
          </div>

          {error && (
            <p className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-center">
              {error}
            </p>
          )}

          {/* Cancel & Save Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-[#134e4a]/20 bg-white text-[#1e2d2b] text-[13.5px] font-semibold hover:bg-[#f7f6f2] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#134e4a] text-white text-[13.5px] font-semibold hover:bg-[#0f3f3c] transition shadow-xs cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
