import React from 'react';
import { Page, Header, Box, Text, Icon, useNavigate } from 'zmp-ui';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const examDate = new Date('2026-06-02').getTime();
  const daysLeft = Math.max(0, Math.ceil((examDate - new Date().getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <Page className="bg-[#F4F7FB] pb-24"> 
      {/* Nền Header Gradient */}
      <Header title="Luyện Thi - Giáo dục Sài Gòn" showBackIcon={false} className="bg-gradient-to-r from-blue-700 to-blue-500 text-white border-none" />
      
      {/* Vùng thông tin học sinh */}
      <Box className="pt-[calc(env(safe-area-inset-top,20px)+100px)] bg-gradient-to-b from-blue-700 via-blue-600 to-[#F4F7FB] pb-6 px-4">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-5 border border-white/30 text-white shadow-lg relative overflow-hidden">
          {/* Vòng tròn trang trí background */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
          
          <Text size="small" className="text-blue-100 mb-1">Thời gian tới kỳ thi tuyển sinh:</Text>
          <div className="flex items-end gap-2 mb-4">
            <Text className="text-5xl font-black">{daysLeft}</Text>
            <Text className="text-lg font-medium mb-1">Ngày</Text>
          </div>
          
          <div className="bg-white rounded-2xl p-4 flex items-center justify-between text-gray-800 shadow-sm">
            <Box>
              <Text className="font-bold text-base">Trần Khắc Anh</Text>
              <Text size="xSmall" className="text-gray-500">Mục tiêu: NV1 Trưng Vương</Text>
            </Box>
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
              KA
            </div>
          </div>
        </div>
      </Box>

      {/* Lưới tiện ích nổi bật */}
      <Box px={4} className="mt-2">
        <div className="flex justify-between items-center mb-4">
          <Text.Title size="small" className="text-gray-800 font-bold">Tiện ích học tập</Text.Title>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: 'zi-poll', label: 'Điểm Số', path: '/mock-tests', color: 'bg-orange-100 text-orange-500' },
            { icon: 'zi-file', label: 'Tài Liệu', path: '/documents', color: 'bg-purple-100 text-purple-500' },
            { icon: 'zi-qrline', label: 'Học Phí', path: '/payment', color: 'bg-green-100 text-green-500' },
            { icon: 'zi-chat', label: 'Hỗ Trợ', path: '#', color: 'bg-rose-100 text-rose-500' },
          ].map((item, idx) => (
            <div key={idx} onClick={() => navigate(item.path)} className="flex flex-col items-center gap-2 active:opacity-70 transition-opacity">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${item.color}`}>
                <Icon icon={item.icon} size={28} />
              </div>
              <Text size="xSmall" className="text-gray-600 font-medium text-center">{item.label}</Text>
            </div>
          ))}
        </div>
      </Box>

      {/* Ca học sắp tới (Mini Card) */}
      <Box p={4} className="mt-4">
        <Text.Title size="small" className="text-gray-800 font-bold mb-3">Ca học hôm nay</Text.Title>
        <div onClick={() => navigate('/schedule')} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 items-center">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex flex-col items-center justify-center text-blue-600">
            <Text className="text-xs font-bold">17</Text>
            <Text className="text-[10px]">Tháng 5</Text>
          </div>
          <div className="flex-1">
            <Text className="font-bold text-gray-800">Toán - Hình Không Gian</Text>
            <Text size="xSmall" className="text-gray-500 mt-1">17:30 - Phòng 204 | Thầy Bình</Text>
          </div>
          <Icon icon="zi-chevron-right" className="text-gray-400" />
        </div>
      </Box>
    </Page>
  );
};

export default HomePage;