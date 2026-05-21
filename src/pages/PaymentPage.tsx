import React, { useState } from 'react';
import { Page, Header, Box, Text, Button, Icon, useSnackbar } from 'zmp-ui';

const PaymentPage: React.FC = () => {
  const { openSnackbar } = useSnackbar();
  const [submitted, setSubmitted] = useState(false);

  // Cấu hình mã hóa đơn giả lập liên kết hệ thống backend
  const invoice = {
    amount: 1850000,
    content: "L10 KAnh 9A1 HPThang5",
    bankBin: "970415", // VietinBank làm mẫu
    accountNo: "102874635241"
  };

  // Tạo đường dẫn ảnh VietQR chuẩn compact theo thông số cấu hình
  const vietQrUrl = `https://img.vietqr.io/image/${invoice.bankBin}-${invoice.accountNo}-compact2.png?amount=${invoice.amount}&addInfo=${encodeURIComponent(invoice.content)}&accountName=TRUNG%20TAM%20LUYEN%20THI%2010`;

  const handleNotifyPayment = () => {
    setSubmitted(true);
    openSnackbar({ text: 'Đã gửi xác nhận. Hệ thống kiểm tra giao dịch trong 5 phút.', type: 'success' });
  };

  return (
    <Page className="bg-gray-50 h-screen flex flex-col">
      <Header title="Thanh Toán Học Phí" />
      
      <Box p={4} className="flex-1 overflow-y-auto flex flex-col items-center">
        <div className="bg-white rounded-2xl p-5 w-full shadow-sm border border-gray-100 text-center relative">
          <Text className="text-gray-500 text-sm">Học phí ôn tập chuyên đề Tháng 5</Text>
          <Text className="text-2xl font-black text-gray-800 mt-1">{invoice.amount.toLocaleString('vi-VN')} đ</Text>
          
          {/* Vùng hiển thị mã QR */}
          <div className="mt-4 p-2 border border-dashed border-gray-200 rounded-xl inline-block relative">
            <img src={vietQrUrl} alt="VietQR" className="w-48 h-48 object-contain mx-auto" />
            {submitted && (
              <div className="absolute inset-0 bg-white/90 flex items-center justify-center rounded-xl">
                <Icon icon="zi-check-circle-solid" size={48} className="text-green-500" />
              </div>
            )}
          </div>

          <div className="w-full bg-gray-50 p-3 rounded-xl text-left mt-4 text-xs gap-2 flex flex-col text-gray-600">
            <div className="flex justify-between"><span>Nội dung chuyển khoản:</span><span className="font-bold text-gray-800">{invoice.content}</span></div>
            <div className="flex justify-between"><span>Hạn hoàn thành:</span><span className="text-red-500 font-medium">10/05/2026</span></div>
          </div>

          <Button 
            variant={submitted ? "secondary" : "primary"} 
            fullWidth 
            className="mt-5 rounded-xl font-medium" 
            onClick={handleNotifyPayment}
            disabled={submitted}
          >
            {submitted ? 'Đã Gửi Xác Nhận' : 'Tôi Đã Chuyển Khoản Thành Công'}
          </Button>
        </div>
      </Box>
    </Page>
  );
};

export default PaymentPage;