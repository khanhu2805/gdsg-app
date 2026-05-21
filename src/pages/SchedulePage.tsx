import React, { useState } from 'react';
import { Page, Header, Box, Text, Tabs } from 'zmp-ui';

const SchedulePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('t2');

  const scheduleData = {
    t2: [
      { id: 1, subject: 'Toán Học - Hình Học Không Gian', time: '17:30 - 19:30', room: 'Phòng 202', teacher: 'Thầy Hoàng Bình' },
      { id: 2, subject: 'Tiếng Anh - Luyện Đề Chuyên Sâu', time: '19:45 - 21:15', room: 'Phòng 105', teacher: 'Cô Minh Thư' }
    ],
    t3: [
      { id: 3, subject: 'Ngữ Văn - Nghị Luận Văn Học', time: '18:00 - 20:00', room: 'Phòng 301', teacher: 'Cô Khánh Chi' }
    ],
    t4: [
      { id: 4, subject: 'Toán Học - Chuyên Đề Đại Số Vận Dụng Cao', time: '17:30 - 19:30', room: 'Phòng 202', teacher: 'Thầy Hoàng Bình' }
    ]
  };

  return (
    <Page className="bg-gray-50 h-screen flex flex-col">
      <Header title="Lịch Học & Ôn Thi" showBackIcon />
      
      <Tabs activeKey={activeTab} onChange={(key) => setActiveTab(key)} className="bg-white shadow-sm flex-none">
        <Tabs.Tab key="t2" label="Thứ 2" />
        <Tabs.Tab key="t3" label="Thứ 3" />
        <Tabs.Tab key="t4" label="Thứ 4" />
      </Tabs>

      <Box p={4} className="flex-1 overflow-y-auto mt-2">
        {scheduleData[activeTab as keyof typeof scheduleData]?.map((item) => (
          <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3">
            <div className="flex justify-between items-start mb-2">
              <Text className="font-bold text-gray-800 text-base flex-1 pr-2">{item.subject}</Text>
              <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded font-semibold whitespace-nowrap">
                {item.room}
              </span>
            </div>
            <div className="flex flex-col gap-1 text-gray-500 text-xs">
              <Text>⏱ Thời gian: <span className="font-medium text-gray-700">{item.time}</span></Text>
              <Text>👨‍🏫 Giảng viên: <span className="font-medium text-gray-700">{item.teacher}</span></Text>
            </div>
          </div>
        )) || (
          <Box className="text-center pt-8 text-gray-400">Không có ca học vào ngày này</Box>
        )}
      </Box>
    </Page>
  );
};

export default SchedulePage;