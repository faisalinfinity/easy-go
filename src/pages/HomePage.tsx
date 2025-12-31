import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import type { AppDispatch, RootState } from '../store';
import { logout } from '../store/slices/authSlice';

export const HomePage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleBooking = () => {
    if (pickupLocation && dropLocation) {
      // Navigate to booking page with locations
      navigate('/booking', { state: { pickupLocation, dropLocation } });
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Header Navigation */}
      <nav className="sticky top-0 z-40 backdrop-blur-lg bg-slate-900/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="shrink-0">
              <svg
                width={140}
                height={43}
                viewBox="0 0 140 43"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-30 sm:w-35 h-auto"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M9.95404 27.2704L3.26815 33.9562C1.42152 35.8029 1.42152 38.7955 3.26815 40.6421C5.11478 42.4888 8.10742 42.4888 9.95404 40.6421L23.3258 27.2704C25.1725 25.4237 25.1725 22.4311 23.3258 20.5845L9.95404 7.21271C8.10742 5.36608 5.11478 5.36608 3.26815 7.21271C1.42152 9.05933 1.42152 12.052 3.26815 13.9003L9.95404 20.5845C11.8007 22.4311 11.8007 25.4237 9.95404 27.2704Z"
                  fill="white"
                />
                <path
                  d="M3.06929 25.1975L0.525467 27.7397C-0.175156 28.442 -0.175156 29.5794 0.525467 30.2818C1.2278 30.9824 2.36696 30.9824 3.06929 30.2818L8.15009 25.1975C8.85243 24.4969 8.85243 23.3578 8.15009 22.6571L3.06929 17.5729C2.36696 16.8723 1.2278 16.8723 0.525467 17.5729C-0.175156 18.2753 -0.175156 19.4127 0.525467 20.115L3.06929 22.6571C3.76992 23.3578 3.76992 24.4969 3.06929 25.1975Z"
                  fill="white"
                />
                <path
                  d="M1.79811 30.806C1.67477 30.806 1.54972 30.794 1.4281 30.7683C1.76043 30.6998 2.07391 30.5388 2.33257 30.2818L7.41508 25.1976C8.1157 24.497 8.1157 23.3578 7.41508 22.6572L2.33257 17.573C2.07391 17.3177 1.76043 17.155 1.4281 17.0865C1.54972 17.0625 1.67477 17.0488 1.79811 17.0488C2.2572 17.0488 2.718 17.2235 3.06917 17.573L8.14996 22.6572C8.50113 23.0066 8.67757 23.4674 8.67757 23.9265C8.67757 24.3873 8.50113 24.8464 8.14996 25.1976L3.06917 30.2818C2.718 30.6313 2.2572 30.806 1.79811 30.806Z"
                  fill="#C7C7C7"
                />
                <path
                  d="M21.0355 29.5606L14.3736 22.9004C12.5286 21.0538 12.5286 18.0594 14.3736 16.2128L16.6639 13.9225L23.3258 20.5844C24.2491 21.5077 24.7116 22.7171 24.7116 23.9265C24.7116 25.1376 24.2491 26.347 23.3258 27.2703L21.0355 29.5606Z"
                  fill="#C7C7C7"
                />
                <path
                  d="M29.203 14.7567L35.8889 8.06914C37.7355 6.22422 37.7355 3.22988 35.8889 1.38497C34.0422 -0.461656 31.0496 -0.461656 29.203 1.38497L15.8312 14.7567C13.9863 16.6016 13.9863 19.596 15.8312 21.4409L29.203 34.8127C31.0496 36.6593 34.0422 36.6593 35.8889 34.8127C37.7355 32.9678 37.7355 29.9734 35.8889 28.1285L29.203 21.4409C27.3581 19.596 27.3581 16.6016 29.203 14.7567Z"
                  fill="white"
                />
                <path
                  d="M36.0892 16.8278L38.6296 14.2874C39.332 13.585 39.332 12.4476 38.6296 11.7453C37.929 11.0429 36.7916 11.0429 36.0892 11.7453L31.0067 16.8278C30.3044 17.5301 30.3044 18.6675 31.0067 19.3699L36.0892 24.4524C36.7916 25.1547 37.929 25.1547 38.6296 24.4524C39.332 23.7518 39.332 22.6126 38.6296 21.912L36.0892 19.3699C35.3869 18.6675 35.3869 17.5301 36.0892 16.8278Z"
                  fill="white"
                />
                <g clipPath="url(#clip0_93_6197)">
                  <path
                    d="M52.5935 24.0153H60.039V27.7765H48.5333V9.11433H59.7448V12.8468H52.5935V16.5274H59.0528V20.1792H52.5935V24.0153Z"
                    fill="white"
                  />
                  <path
                    d="M73.4408 13.3537H76.3533V27.7477H73.2851L72.9621 26.469C72.3393 27.0033 71.6313 27.4223 70.8398 27.7247C70.0468 28.0242 69.1976 28.174 68.2907 28.174C66.8489 28.174 65.5584 27.8413 64.4209 27.1775C63.2818 26.5094 62.3821 25.6036 61.7218 24.4588C61.0643 23.3112 60.7356 22.0094 60.7356 20.5536C60.7356 19.1136 61.0643 17.8205 61.7218 16.6714C62.3821 15.5237 63.2818 14.6208 64.4209 13.9642C65.5584 13.3076 66.8489 12.9793 68.2907 12.9793C69.2163 12.9793 70.08 13.1348 70.8802 13.4458C71.6789 13.7568 72.3912 14.1874 73.014 14.736L73.4408 13.3537ZM68.6136 24.4991C69.3591 24.4991 70.0295 24.3307 70.6264 23.9923C71.2219 23.6553 71.689 23.1888 72.0278 22.5926C72.3652 21.9979 72.5354 21.3182 72.5354 20.5536C72.5354 19.8048 72.3652 19.1338 72.0278 18.5376C71.689 17.9429 71.2219 17.472 70.6264 17.1264C70.0295 16.7779 69.3591 16.6023 68.6136 16.6023C67.848 16.6023 67.1718 16.7779 66.5836 17.1264C65.9953 17.472 65.5311 17.9429 65.1937 18.5376C64.8548 19.1338 64.6862 19.8048 64.6862 20.5536C64.6862 21.3182 64.8548 21.9936 65.1937 22.5811C65.5311 23.1657 65.9953 23.6323 66.5836 23.9807C67.1718 24.3263 67.848 24.4991 68.6136 24.4991Z"
                    fill="white"
                  />
                  <path
                    d="M83.6961 28.174C82.485 28.174 81.4253 27.9609 80.5184 27.5346C79.61 27.1084 78.9036 26.5094 78.396 25.7375C77.8885 24.9657 77.6348 24.0643 77.6348 23.0304H81.4238C81.4426 23.6726 81.6733 24.1521 82.1159 24.4703C82.5614 24.79 83.1324 24.9484 83.8288 24.9484C84.3781 24.9484 84.8568 24.8303 85.2648 24.5913C85.6757 24.3494 85.8819 23.9894 85.8819 23.5084C85.8819 23.0131 85.6109 22.6646 85.0687 22.4601C84.5266 22.2528 83.872 22.0886 83.1079 21.9648C82.5384 21.8769 81.9458 21.7516 81.3316 21.5904C80.7159 21.4291 80.1507 21.1987 79.636 20.8992C79.1198 20.5968 78.6974 20.1777 78.3672 19.6435C78.0399 19.1107 77.877 18.4166 77.877 17.5642C77.877 16.6584 78.1207 15.8592 78.6094 15.168C79.0968 14.474 79.7715 13.9354 80.6337 13.5552C81.4988 13.1722 82.5196 12.9793 83.6961 12.9793C84.8525 12.9793 85.8617 13.1794 86.7239 13.5783C87.589 13.9786 88.2609 14.5388 88.7425 15.2602C89.2226 15.9787 89.4634 16.8183 89.4634 17.7773H85.7493C85.7493 17.2099 85.5561 16.7837 85.1725 16.4986C84.7919 16.2149 84.2628 16.0723 83.5866 16.0723C82.9824 16.0723 82.511 16.2019 82.1736 16.4583C81.8348 16.716 81.6661 17.0501 81.6661 17.4605C81.6661 17.9414 81.9328 18.2698 82.4677 18.4454C83.0012 18.6226 83.6413 18.7738 84.3882 18.9005C84.9765 19.0042 85.582 19.1338 86.2049 19.2864C86.8277 19.4362 87.4059 19.6637 87.9408 19.9661C88.4743 20.2656 88.9054 20.6832 89.2327 21.216C89.5628 21.7502 89.7287 22.4529 89.7287 23.3241C89.7287 24.3033 89.4778 25.1587 88.9789 25.8873C88.4829 26.613 87.7808 27.1761 86.8739 27.5749C85.9655 27.9738 84.9072 28.174 83.6961 28.174Z"
                    fill="white"
                  />
                  <path
                    d="M101.023 13.3767H105.187L98.8833 27.5922C98.3138 28.8896 97.7356 29.9322 97.1474 30.7199C96.562 31.5104 95.8959 32.085 95.1461 32.4421C94.3993 32.7992 93.4823 32.9778 92.3952 32.9778H90.7976V29.4584H92.1587C92.7816 29.4584 93.2747 29.3864 93.6409 29.2453C94.0057 29.1028 94.3171 28.8392 94.5752 28.4562C94.8318 28.0761 95.113 27.5217 95.4172 26.7916L95.4691 26.6821L89.3558 13.3767H93.6005L97.4415 22.2297L101.023 13.3767Z"
                    fill="white"
                  />
                  <path
                    d="M114.073 18.0192H124.033C124.013 19.4937 123.774 20.8502 123.312 22.0857C122.851 23.3183 122.196 24.3897 121.352 25.2998C120.505 26.207 119.5 26.9125 118.335 27.4194C117.17 27.922 115.884 28.174 114.477 28.174C113.104 28.174 111.83 27.9335 110.653 27.454C109.48 26.9745 108.453 26.3006 107.574 25.4322C106.693 24.5611 106.012 23.53 105.532 22.3392C105.05 21.1497 104.811 19.8595 104.811 18.4685C104.811 17.0674 105.045 15.7757 105.515 14.592C105.988 13.4098 106.657 12.3788 107.522 11.4989C108.387 10.6205 109.405 9.93656 110.578 9.4484C111.755 8.95737 113.027 8.71113 114.396 8.71113C115.945 8.71113 117.378 9.01497 118.693 9.6212C120.011 10.2246 121.115 11.0597 122.003 12.1268C122.894 13.1952 123.483 14.4293 123.768 15.8304H119.604C119.212 14.8167 118.552 14.0189 117.626 13.4343C116.699 12.8468 115.649 12.553 114.477 12.553C113.373 12.553 112.402 12.8064 111.565 13.3133C110.73 13.8202 110.077 14.5143 109.604 15.3927C109.131 16.2725 108.894 17.2978 108.894 18.4685C108.894 19.6248 109.125 20.6443 109.586 21.527C110.051 22.4068 110.701 23.0966 111.536 23.5948C112.373 24.0902 113.354 24.3379 114.477 24.3379C115.688 24.3379 116.774 24.0441 117.736 23.4566C118.696 22.8691 119.346 22.0958 119.685 21.1353H114.073V18.0192Z"
                    fill="white"
                  />
                  <path
                    d="M132.231 28.174C130.735 28.174 129.4 27.8413 128.223 27.1775C127.05 26.5094 126.125 25.6036 125.449 24.4588C124.772 23.3112 124.434 22.0166 124.434 20.5766C124.434 19.1222 124.772 17.8205 125.449 16.6714C126.125 15.5237 127.05 14.6208 128.223 13.9642C129.4 13.3076 130.735 12.9793 132.231 12.9793C133.708 12.9793 135.031 13.3076 136.205 13.9642C137.382 14.6208 138.307 15.5237 138.985 16.6714C139.661 17.8205 140 19.1222 140 20.5766C140 22.0166 139.661 23.3112 138.985 24.4588C138.307 25.6036 137.382 26.5094 136.205 27.1775C135.031 27.8413 133.708 28.174 132.231 28.174ZM132.231 24.5222C133.35 24.5222 134.264 24.1593 134.977 23.4335C135.692 22.7049 136.049 21.7516 136.049 20.5766C136.049 19.4059 135.692 18.4555 134.977 17.7254C134.264 16.9968 133.35 16.6311 132.231 16.6311C131.09 16.6311 130.163 16.9968 129.452 17.7254C128.739 18.4555 128.385 19.4059 128.385 20.5766C128.385 21.7516 128.739 22.7049 129.452 23.4335C130.163 24.1593 131.09 24.5222 132.231 24.5222Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_93_6197">
                    <rect
                      width="91.4667"
                      height="24.2666"
                      fill="white"
                      transform="translate(48.5333 8.71112)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>

            {/* Navigation Links - Hidden on mobile */}
            <div className="hidden md:flex items-center gap-8">
              <button className="text-white font-black hover:text-blue-400 transition">Home</button>
              <button className="text-white/50 font-medium hover:text-white transition">Booking</button>
              <button className="text-white/50 font-medium hover:text-white transition">Wallet</button>
              <button className="text-white/50 font-medium hover:text-white transition">Profile</button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 sm:gap-6">
              {/* Notification Icon */}
              <button className="p-2 hover:bg-white/10 rounded-lg transition">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 35 35"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.2291 35C19.3457 35.0004 20.4241 34.6116 21.2617 33.9067C22.0993 33.2019 22.6385 32.2294 22.778 31.1719C22.817 30.8722 22.5557 30.625 22.2395 30.625H14.2187C13.9024 30.625 13.6412 30.8722 13.6801 31.1719C13.8197 32.2294 14.3589 33.2019 15.1965 33.9067C16.0341 34.6116 17.1125 35.0004 18.2291 35ZM6.77075 10.9375C6.77075 8.03669 7.97797 5.2547 10.1268 3.20352C12.2757 1.15234 15.1901 0 18.2291 0C21.268 0 24.1825 1.15234 26.3313 3.20352C28.4802 5.2547 29.6874 8.03669 29.6874 10.9375V17.3841C29.6874 17.4934 29.7218 17.5984 29.7837 17.6881L33.6864 23.2772C34.0342 23.7774 34.2335 24.3582 34.2632 24.9579C34.2929 25.5576 34.1518 26.1538 33.8549 26.6831C33.558 27.2124 33.1165 27.655 32.5772 27.9639C32.0379 28.2728 31.421 28.4365 30.792 28.4375H5.66617C5.03592 28.439 4.41712 28.2767 3.87605 27.9682C3.33499 27.6597 2.89204 27.2165 2.59466 26.686C2.29727 26.1556 2.15665 25.5579 2.18786 24.9571C2.21906 24.3562 2.42091 23.7748 2.7718 23.275L6.6745 17.6881C6.73678 17.5978 6.77022 17.4922 6.77075 17.3841V10.9375Z"
                    fill="white"
                  />
                </svg>
              </button>

              {/* User Info - Hidden on small screens */}
              <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5">
                <div className="text-right">
                  <p className="text-xs sm:text-sm font-semibold line-clamp-1">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-white/50 line-clamp-1">{user?.email}</p>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 hover:bg-white/10 rounded-lg transition"
              >
                <div className="space-y-1">
                  <div className="w-6 h-0.5 bg-white rounded" />
                  <div className="w-6 h-0.5 bg-white rounded" />
                  <div className="w-4 h-0.5 bg-white rounded" />
                </div>
              </button>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="px-3 sm:px-4 py-2 text-sm font-semibold bg-red-600/20 hover:bg-red-600/40 border border-red-500/50 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10 space-y-3">
              <button className="block w-full text-left text-white font-black hover:text-blue-400 transition">
                Home
              </button>
              <button className="block w-full text-left text-white/50 font-medium hover:text-white transition">
                Booking
              </button>
              <button className="block w-full text-left text-white/50 font-medium hover:text-white transition">
                Wallet
              </button>
              <button className="block w-full text-left text-white/50 font-medium hover:text-white transition">
                Profile
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Glassmorphism Background */}
      <svg
        className="absolute inset-0 w-full h-screen pointer-events-none opacity-20"
        viewBox="0 0 1459 863"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="bgGradient"
            x1="1459"
            y1="782.238"
            x2="0"
            y2="237.915"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.35" stopColor="#DEEFFF" stopOpacity="0.2" />
            <stop offset="1" stopColor="#606599" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect width="1459" height="863" fill="url(#bgGradient)" rx="25" />
      </svg>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Section - Booking Form */}
          <div className="flex flex-col justify-start gap-6">
            {/* Welcome Message */}
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Welcome, <span className="text-blue-400">{user?.firstName}!</span>
              </h2>
              <p className="text-white/60 text-sm sm:text-base">
                Ready to ship? Start your delivery journey today
              </p>
            </div>

            {/* Booking Form Cards */}
            <div className="space-y-4">
              {/* Pickup Location */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-linear-to-b from-white to-gray-300 flex items-center justify-center shadow-lg">
                  <svg
                    width={24}
                    height={28}
                    viewBox="0 0 26 27"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21.4166 15.7427L9.07899 0.97116C8.76438 0.594479 8.15244 0.765774 8.07911 1.25105L6.73984 10.1132C6.72426 10.2163 6.68062 10.3132 6.6137 10.3933L0.867136 17.267C0.543875 17.6536 0.845417 18.2387 1.3479 18.1998L21.0237 16.6753C21.4849 16.6395 21.7132 16.0978 21.4166 15.7427Z"
                      fill="url(#paintArrow)"
                    />
                    <defs>
                      <linearGradient
                        id="paintArrow"
                        x1="8.86594"
                        y1="22.3091"
                        x2="17.1341"
                        y2="4.00519"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#3917BE" />
                        <stop offset={1} stopColor="#091697" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Pick-Up Location"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 focus:border-blue-400 text-white placeholder-white/50 outline-none transition"
                />
              </div>

              {/* Divider */}
              <div className="flex justify-start pl-8 sm:pl-12">
                <div className="w-0.5 h-12 bg-linear-to-b from-white to-transparent opacity-30" />
              </div>

              {/* Drop Location */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-linear-to-b from-white to-gray-300 flex items-center justify-center shadow-lg">
                  <svg
                    width={20}
                    height={27}
                    viewBox="0 0 20 27"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 7.5C8.61917 7.5 7.5 8.61917 7.5 10C7.5 11.3808 8.61917 12.5 10 12.5C11.3808 12.5 12.5 11.3808 12.5 10C12.5 8.61917 11.3808 7.5 10 7.5ZM10 14.1667C7.69917 14.1667 5.83333 12.3017 5.83333 10C5.83333 7.69833 7.69917 5.83333 10 5.83333C12.3008 5.83333 14.1667 7.69833 14.1667 10C14.1667 12.3017 12.3008 14.1667 10 14.1667ZM10 0C4.4775 0 0 4.4775 0 10C0 14.1817 8.3375 26.6758 10 26.6667C11.6367 26.6758 20 14.125 20 10C20 4.4775 15.5225 0 10 0Z"
                      fill="url(#paintLocation)"
                    />
                    <defs>
                      <linearGradient
                        id="paintLocation"
                        x1={10}
                        y1={0}
                        x2={10}
                        y2="26.6667"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#3917BE" />
                        <stop offset={1} stopColor="#091697" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Drop Location"
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 focus:border-blue-400 text-white placeholder-white/50 outline-none transition"
                />
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={handleBooking}
              disabled={!pickupLocation || !dropLocation}
              className="w-full mt-4 px-6 py-4 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition transform hover:scale-105 shadow-lg"
            >
              Book Now
            </button>
          </div>

          {/* Right Section - Image with Delivery Elements */}
          <div className="hidden lg:flex flex-col justify-center items-center">
            <div className="relative w-full max-w-md aspect-square">
              {/* Placeholder Image */}
              <div className="w-full h-full rounded-2xl bg-linear-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center backdrop-blur-sm overflow-hidden">
                <div className="absolute inset-0">
                  {/* Delivery bikes scattered */}
                  <div className="absolute top-1/4 left-1/4 opacity-70 hover:opacity-100 transition">
                    <svg
                      width={50}
                      height={25}
                      viewBox="0 0 50 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx={10} cy={15} r={8} fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
                      <circle cx={40} cy={15} r={8} fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
                      <rect x={15} y={10} width={20} height={6} fill="white" opacity="0.3" />
                    </svg>
                  </div>
                  <div className="absolute bottom-1/4 right-1/4 opacity-70 hover:opacity-100 transition">
                    <svg
                      width={50}
                      height={25}
                      viewBox="0 0 50 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx={10} cy={15} r={8} fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
                      <circle cx={40} cy={15} r={8} fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
                      <rect x={15} y={10} width={20} height={6} fill="white" opacity="0.3" />
                    </svg>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-sm">Delivery Network Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-12 sm:mt-16">
          <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-6 text-center hover:bg-white/10 transition">
            <div className="text-2xl sm:text-3xl font-bold text-blue-400">0</div>
            <p className="text-xs sm:text-sm text-white/60 mt-2">Active Bookings</p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-6 text-center hover:bg-white/10 transition">
            <div className="text-2xl sm:text-3xl font-bold text-purple-400">0</div>
            <p className="text-xs sm:text-sm text-white/60 mt-2">Completed</p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-6 text-center hover:bg-white/10 transition col-span-2 sm:col-span-1">
            <div className="text-2xl sm:text-3xl font-bold text-green-400">₹0</div>
            <p className="text-xs sm:text-sm text-white/60 mt-2">Total Spent</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 mt-12 sm:mt-16 py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center text-white/50 text-xs sm:text-sm">
          <p>&copy; 2024 EasyGo. All rights reserved. Made with ❤️</p>
        </div>
      </footer>
    </div>
  );
};
