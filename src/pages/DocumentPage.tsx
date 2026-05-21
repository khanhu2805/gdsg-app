import React, { useState } from 'react';
import { Page, Header, Box, Text, Tabs, Icon, useSnackbar } from 'zmp-ui';

const DocumentPage: React.FC = () => {
  const { openSnackbar } = useSnackbar();
  const [subject, setSubject] = useState('math');

  const docs = {
    math: [
      { name: 'Bộ 20 đề thi thử Toán Lớp 10 có đáp án - Cấu trúc mới', size: '2.4 MB' },
      { name: 'Tóm tắt lý thuyết Đại số và Hình học lớp 9 cốt lõi', size: '1.1 MB' }
    ],
    literature: [
      { name: 'Sổ tay dẫn chứng Nghị luận xã hội đạt điểm tối đa', size: '3.5 MB' },
      { name: 'Phân tích các tác phẩm thơ trọng tâm ôn thi 10', size: '1.8 MB' }
    ]
  };

  const handleDownload = (name: string) => {
    openSnackbar({ text: `Đang tải: ${name.slice(0, 20)}...`, type: 'success' });
  };

  return (
    <Page className="bg-gray-50 h-screen flex flex-col">
      <Header title="Kho Đề Thi & Tài Liệu" />
      
      <Tabs activeKey={subject} onChange={(key) => setSubject(key)} className="bg-white shadow-sm flex-none">
        <Tabs.Tab key="math" label="Môn Toán" />
        <Tabs.Tab key="literature" label="Ngữ Văn" />
      </Tabs>

      <Box p={4} className="flex-1 overflow-y-auto mt-2">
        {docs[subject as keyof typeof docs]?.map((doc, idx) => (
          <div key={idx} onClick={() => handleDownload(doc.name)} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center mb-3 active:bg-gray-50 transition-colors">
            <div className="flex items-start gap-3 flex-1 pr-2">
              <Icon icon="zi-note" className="text-red-500 mt-0.5 flex-none" />
              <div>
                <Text className="font-semibold text-gray-800 text-sm leading-snug">{doc.name}</Text>
                <Text size="xSmall" className="text-gray-400 mt-0.5">{doc.size}</Text>
              </div>
            </div>
            <Icon icon="zi-download" className="text-blue-600 flex-none" />
          </div>
        ))}
      </Box>
    </Page>
  );
};

export default DocumentPage;