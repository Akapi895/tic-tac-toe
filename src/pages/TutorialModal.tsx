import React, { useEffect } from 'react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">🎮 Hướng dẫn chơi Tic Tac Toe</h2>
            <p className="text-blue-100 text-sm mt-1">Tìm hiểu cách chơi và chiến thắng!</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-blue-200 transition-colors p-2 hover:bg-white hover:bg-opacity-20 rounded-lg"
            aria-label="Đóng modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(85vh-180px)] scrollbar-hide">

          <div className="space-y-6">
            <section className="bg-gradient-to-r from-green-50 to-green-100 p-5 rounded-xl border border-green-200">
              <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center">
                📋 Luật chơi cơ bản
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-green-700 font-medium">🎯 Mục tiêu:</span>
                  <p className="text-gray-700 text-sm mt-1">Tạo thành hàng 3 ký hiệu liên tiếp</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-green-700 font-medium">🎮 Lưới:</span>
                  <p className="text-gray-700 text-sm mt-1">Trò chơi trên bảng 3×3</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-green-700 font-medium">🔄 Lượt chơi:</span>
                  <p className="text-gray-700 text-sm mt-1">Lần lượt đặt X và O</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-green-700 font-medium">🏆 Thắng:</span>
                  <p className="text-gray-700 text-sm mt-1">Ngang, dọc hoặc chéo</p>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-r from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-200">
              <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center">
                🎮 Chế độ chơi
              </h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-2">👥</span>
                    <h4 className="font-bold text-gray-800">Người vs Người</h4>
                  </div>
                  <p className="text-gray-600">Hai người chơi cùng nhau trên một màn hình</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-2">🤖</span>
                    <h4 className="font-bold text-gray-800">Người vs Máy</h4>
                  </div>
                  <p className="text-gray-600 mb-3">Thách thức bản thân với AI thông minh:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <span className="font-semibold text-green-600">😊 Dễ</span>
                      <p className="text-sm text-gray-600 mt-1">Máy đánh ngẫu nhiên, dễ thắng</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg">
                      <span className="font-semibold text-red-600">😤 Khó</span>
                      <p className="text-sm text-gray-600 mt-1">Thuật toán Minimax, khó thắng!</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-r from-orange-50 to-orange-100 p-5 rounded-xl border border-orange-200">
              <h3 className="text-xl font-bold mb-4 text-orange-800 flex items-center">
                🎯 Điều khiển
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-lg shadow-sm flex items-center">
                  <span className="text-2xl mr-3">👆</span>
                  <div>
                    <span className="font-medium text-gray-800">Click ô trống</span>
                    <p className="text-sm text-gray-600">Để đặt ký hiệu của bạn</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm flex items-center">
                  <span className="text-2xl mr-3">🆕</span>
                  <div>
                    <span className="font-medium text-gray-800">Nút "Ván mới"</span>
                    <p className="text-sm text-gray-600">Bắt đầu trận đấu mới</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm flex items-center">
                  <span className="text-2xl mr-3">🔄</span>
                  <div>
                    <span className="font-medium text-gray-800">Nút "Reset"</span>
                    <p className="text-sm text-gray-600">Xóa điểm số hiện tại</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm flex items-center">
                  <span className="text-2xl mr-3">⚙️</span>
                  <div>
                    <span className="font-medium text-gray-800">Sidebar</span>
                    <p className="text-sm text-gray-600">Chọn chế độ & độ khó</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-r from-purple-50 to-purple-100 p-5 rounded-xl border border-purple-200">
              <h3 className="text-xl font-bold mb-4 text-purple-800 flex items-center">
                💡 Mẹo chơi hay
              </h3>
              <div className="space-y-3">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-purple-700 mb-2">🎯 Chiến lược tấn công:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Ưu tiên chiếm ô giữa (vị trí mạnh nhất)</li>
                    <li>• Tạo ra nhiều cơ hội thắng cùng lúc</li>
                    <li>• Chiếm các góc khi có thể</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-purple-700 mb-2">🛡️ Chiến lược phòng thủ:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Luôn chặn đối thủ khi họ sắp thắng</li>
                    <li>• Với máy ở chế độ khó, tập trung phòng thủ!</li>
                    <li>• Quan sát kỹ các đường chéo</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-r from-gray-50 to-gray-100 p-5 rounded-xl border border-gray-300">
              <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                🧠 Thuật toán Minimax
              </h3>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-gray-700 leading-relaxed">
                  Ở chế độ khó, máy tính sử dụng <span className="font-semibold text-blue-600">thuật toán Minimax</span> - 
                  một thuật toán tìm kiếm đệ quy thông minh. Nó dự đoán trước tất cả các tình huống có thể xảy ra 
                  và chọn nước đi tốt nhất, làm cho máy gần như <span className="font-semibold text-red-600">bất bại</span>! 
                  Thử thách bản thân xem bạn có thể hòa với nó không? 🏆
                </p>
                <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Mẹo:</strong> Để hòa với máy ở chế độ khó, bạn cần chơi hoàn hảo từ nước đi đầu tiên!
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-4 flex justify-center">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            🚀 Bắt đầu chơi ngay!
          </button>
        </div>
      </div>
    </div>
  );
};

export default TutorialModal;
