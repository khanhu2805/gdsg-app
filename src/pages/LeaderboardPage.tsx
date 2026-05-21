import React from 'react';
import { Page, Header, Box, Text, Icon } from 'zmp-ui';

const LeaderboardPage: React.FC = () => {
  const topStudents = [
    { rank: 1, name: 'Nguyễn Hải Đăng', score: 28.5, school: 'THCS Nguyễn Du' },
    { rank: 2, name: 'Lê Hoàng Anh', score: 27.75, school: 'THCS Lê Quý Đôn' },
    { rank: 3, name: 'Phạm Minh Châu', score: 27.0, school: 'THCS Trần Đại Nghĩa' },
    { rank: 4, name: 'Trần Khắc Anh', score: 24.75, school: 'THCS Đồng Khởi', isMe: true },
    { rank: 5, name: 'Vũ Quốc Bảo', score: 24.0, school: 'THCS Nguyễn Du' },
  ];

  return (
    <Page className="bg-[#F4F7FB] h-screen pb-20 overflow-y-auto">
      <Header title="Bảng Vàng Thành Tích" showBackIcon={false} className="bg-white" />
      
      <Box className="pt-[calc(env(safe-area-inset-top,20px)+44px)] px-4 pb-6">
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl p-5 text-white shadow-xl mt-4 mb-8 text-center relative">
          <Icon icon="zi-star-solid" size={40} className="text-yellow-200 mb-2" />
          <Text.Title className="text-xl font-bold">Vinh Danh Top 50</Text.Title>
          <Text size="small" className="text-white/80 mt-1">Kỳ thi thử đợt 3 - Tháng 5/2026</Text>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {topStudents.map((student) => (
            <div 
              key={student.rank} 
              className={`flex items-center gap-4 p-4 border-b border-gray-50 last:border-0 ${student.isMe ? 'bg-blue-50' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                ${student.rank === 1 ? 'bg-yellow-100 text-yellow-600' : 
                  student.rank === 2 ? 'bg-gray-200 text-gray-600' : 
                  student.rank === 3 ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-500'}`}
              >
                {student.rank}
              </div>
              
              <div className="flex-1">
                <Text className={`font-bold ${student.isMe ? 'text-blue-700' : 'text-gray-800'}`}>
                  {student.name} {student.isMe && '(Bạn)'}
                </Text>
                <Text size="xSmall" className="text-gray-500">{student.school}</Text>
              </div>
              
              <div className="text-right">
                <Text className="font-bold text-red-500 text-lg">{student.score}</Text>
              </div>
            </div>
          ))}
        </div>
      </Box>
    </Page>
  );
};

export default LeaderboardPage;