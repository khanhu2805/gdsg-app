import React from 'react';
import { Page, Header, Box, Text, Icon, List } from 'zmp-ui';

const ProfilePage: React.FC = () => {
  return (
    <Page className="bg-[#F4F7FB] h-screen pb-20 overflow-y-auto">
      <Header title="Hồ Sơ Cá Nhân" showBackIcon={false} className="bg-white" />
      
      <Box className="pt-[calc(env(safe-area-inset-top,20px)+60px)] px-4 flex flex-col items-center">
        <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white mb-3">
          <Text className="text-3xl font-bold text-white">KA</Text>
        </div>
        <Text.Title className="text-xl font-bold text-gray-800">Trần Khắc Anh</Text.Title>
        <Text size="small" className="text-gray-500 mb-6">Mã HS: 26LT10-0482</Text>
      </Box>

      <Box px={4} className="mb-6">
        <Text.Title size="small" className="text-gray-800 font-bold mb-3 pl-1">Đăng ký Nguyện Vọng</Text.Title>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 flex flex-col gap-3">
          <div className="flex gap-3 items-center">
            <span className="bg-red-100 text-red-600 font-bold text-xs px-2 py-1 rounded">NV1</span>
            <Text className="font-semibold text-gray-800 flex-1">THPT Trưng Vương</Text>
            <Text size="xSmall" className="text-gray-400">Điểm chuẩn 24: 21.5</Text>
          </div>
          <div className="flex gap-3 items-center">
            <span className="bg-orange-100 text-orange-600 font-bold text-xs px-2 py-1 rounded">NV2</span>
            <Text className="font-semibold text-gray-800 flex-1">THPT Marie Curie</Text>
            <Text size="xSmall" className="text-gray-400">Điểm chuẩn 24: 20.0</Text>
          </div>
          <div className="flex gap-3 items-center">
            <span className="bg-green-100 text-green-600 font-bold text-xs px-2 py-1 rounded">NV3</span>
            <Text className="font-semibold text-gray-800 flex-1">THPT Ten Lơ Man</Text>
            <Text size="xSmall" className="text-gray-400">Điểm chuẩn 24: 18.5</Text>
          </div>
        </div>
      </Box>

      <Box px={4}>
        <List className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <List.Item title="Chỉnh sửa thông tin liên hệ" prefix={<Icon icon="zi-edit" className="text-blue-500"/>} suffix={<Icon icon="zi-chevron-right" />} />
          <List.Item title="Đổi mật khẩu hệ thống" prefix={<Icon icon="zi-lock" className="text-orange-500"/>} suffix={<Icon icon="zi-chevron-right" />} />
          <List.Item title="Liên hệ giáo vụ" prefix={<Icon icon="zi-call" className="text-green-500"/>} suffix={<Icon icon="zi-chevron-right" />} />
        </List>
      </Box>
    </Page>
  );
};

export default ProfilePage;