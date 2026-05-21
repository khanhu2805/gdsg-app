import React, { useState } from 'react';
import { BottomNavigation, Icon, useNavigate } from 'zmp-ui';
import { useLocation } from 'react-router-dom';

const LayoutB: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.pathname);

  // Ẩn BottomNav ở những trang chi tiết (ví dụ: đang làm bài, hoặc đang thanh toán)
  const hideBottomNav = ['/payment', '/documents'].includes(location.pathname);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {children}
      </div>
      
      {!hideBottomNav && (
        <BottomNavigation
          fixed
          activeKey={activeTab}
          onChange={(key) => {
            setActiveTab(key);
            navigate(key, { animate: false }); // Chuyển tab không có animation để mượt hơn
          }}
          className="shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-2xl z-50 bg-white/90 backdrop-blur-md"
        >
          <BottomNavigation.Item key="/" label="Trang Chủ" icon={<Icon icon="zi-home" />} activeIcon={<Icon icon="zi-home" className="text-blue-600" />} />
          <BottomNavigation.Item key="/schedule" label="Lịch Học" icon={<Icon icon="zi-calendar" />} activeIcon={<Icon icon="zi-calendar" className="text-blue-600" />} />
          <BottomNavigation.Item key="/leaderboard" label="Bảng Vàng" icon={<Icon icon="zi-star" />} activeIcon={<Icon icon="zi-star-solid" className="text-yellow-500" />} />
          <BottomNavigation.Item key="/profile" label="Cá Nhân" icon={<Icon icon="zi-user" />} activeIcon={<Icon icon="zi-user-solid" className="text-blue-600" />} />
        </BottomNavigation>
      )}
    </div>
  );
};

export default LayoutB;