import React from 'react';
import { Page, Header, Box, Text, Icon } from 'zmp-ui';

const MockTestPage: React.FC = () => {
  const records = [
    { name: 'Đợt Khảo Sát 03', date: '15/05/2026', toán: 8.5, văn: 7.25, anh: 9.0, total: 24.75, status: 'Đạt NV1' },
    { name: 'Đợt Khảo Sát 02', date: '22/04/2026', toán: 7.75, văn: 6.5, anh: 8.5, total: 22.75, status: 'Đạt NV2' }
  ];

  return (
    <Page className="bg-gray-50 h-screen overflow-y-auto">
      <Header title="Tiến Độ & Điểm Thi Thử" showBackIcon />
      
      <Box p={4}>
        {/* Tóm tắt tổng quan */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-5 text-white shadow-sm mb-5">
          <Text className="text-white/80 text-xs font-medium">Kết quả đợt thi gần nhất</Text>
          <div className="flex items-baseline gap-2 mt-1">
            <Text.Title className="text-4xl font-bold text-white">24.75</Text.Title>
            <Text className="text-sm">/ 30 Điểm Tổng</Text>
          </div>
          <div className="mt-3 bg-white/20 rounded-lg p-2 text-xs flex justify-between">
            <span>Xếp hạng cơ sở: #12/240</span>
            <span className="font-bold text-yellow-200">Đạt ngưỡng nguyện vọng 1</span>
          </div>
        </div>

        <Text.Title size="small" className="mb-3 text-gray-800 font-bold">Lịch sử chi tiết</Text.Title>
        {records.map((rec, index) => (
          <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2 mb-3">
              <div>
                <Text className="font-bold text-gray-800">{rec.name}</Text>
                <Text size="xSmall" className="text-gray-400">{rec.date}</Text>
              </div>
              <span className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full font-bold">
                {rec.status}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-gray-50 p-2 rounded-lg">
                <Text size="xSmall" className="text-gray-400">Toán</Text>
                <Text className="font-bold text-blue-600 text-base">{rec.toán}</Text>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg">
                <Text size="xSmall" className="text-gray-400">Ngữ Văn</Text>
                <Text className="font-bold text-blue-600 text-base">{rec.văn}</Text>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg">
                <Text size="xSmall" className="text-gray-400">Tiếng Anh</Text>
                <Text className="font-bold text-blue-600 text-base">{rec.anh}</Text>
              </div>
            </div>
          </div>
        ))}
      </Box>
    </Page>
  );
};

export default MockTestPage;