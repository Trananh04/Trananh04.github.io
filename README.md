# Trananh04.github.io

Portfolio cá nhân của Trần Tuấn Anh, sinh viên ngành Trí tuệ nhân tạo tại Đại học Thăng Long.

Website giới thiệu các dự án cá nhân liên quan đến AI, RAG, Graph Neural Network, Computer Vision, backend engineering và triển khai hệ thống. Mục tiêu của portfolio là trình bày rõ năng lực xây dựng sản phẩm từ ý tưởng kỹ thuật đến giao diện hoàn chỉnh có thể triển khai trên GitHub Pages.

## Thông tin liên hệ

- Email: [anhtank47@gmail.com](mailto:anhtank47@gmail.com)
- GitHub: [github.com/Trananh04](https://github.com/Trananh04)
- Website: [Trananh04.github.io](https://Trananh04.github.io)

## Dự án nổi bật

### Drug Repositioning with GNN

Dự án sử dụng Graph Neural Network cho bài toán tái định vị thuốc. Dữ liệu được biểu diễn dưới dạng đồ thị dị thể gồm thuốc, bệnh và các quan hệ như độ tương đồng, liên kết điều trị hoặc liên kết sinh học. Mục tiêu là học biểu diễn trên đồ thị để dự đoán những cặp thuốc - bệnh tiềm năng, hỗ trợ bước sàng lọc ban đầu trong nghiên cứu y sinh.

Điểm chính:

- Chuẩn bị dữ liệu dạng graph với nhiều loại node và nhiều loại quan hệ.
- Xây dựng đặc trưng và ma trận liên kết để mô hình học được cấu trúc giữa thuốc và bệnh.
- Tập trung vào bài toán dự đoán liên kết, giúp gợi ý các hướng nghiên cứu có khả năng tiếp tục đánh giá.

### RAG Chatbot Django FAISS Gemini

Hệ thống chatbot hỏi đáp tài liệu theo kiến trúc Retrieval-Augmented Generation. Django được dùng làm backend, FAISS đảm nhiệm tìm kiếm vector, còn Gemini tạo câu trả lời dựa trên phần ngữ cảnh đã truy xuất. Dự án hướng tới việc xây dựng chatbot có thể trả lời theo nguồn dữ liệu riêng thay vì chỉ dựa vào kiến thức tổng quát của mô hình.

Điểm chính:

- Thiết kế luồng nạp tài liệu, chia đoạn, embedding và lưu chỉ mục vector.
- Tìm kiếm các đoạn liên quan bằng semantic search trước khi tạo câu trả lời.
- Giảm rủi ro trả lời sai ngữ cảnh bằng cách ưu tiên dữ liệu truy xuất được từ tài liệu.

### Video Generation Pipeline

Pipeline tự động hóa quy trình tạo video AI từ prompt, keyframe và remote API. Dự án tập trung vào cách tổ chức đầu vào, điều phối trạng thái xử lý và chuẩn hóa output để quá trình tạo video có thể lặp lại, thử nghiệm và mở rộng dễ hơn.

Điểm chính:

- Quản lý prompt, keyframe và các bước xử lý trong một luồng thống nhất.
- Kết nối remote API để tự động hóa các tác vụ tạo nội dung.
- Hỗ trợ thử nghiệm nhiều biến thể prompt và tái tạo kết quả khi cần chỉnh sửa.

### Postiz Self-hosting & Social Media Automation

Dự án triển khai Postiz theo mô hình self-hosting để quản lý và tự động hóa đăng bài mạng xã hội. Trọng tâm là cấu hình Docker, kết nối service, quản lý biến môi trường và chuẩn bị hệ thống có thể vận hành ổn định.

Điểm chính:

- Sử dụng Docker để triển khai service và quản lý network.
- Cấu hình môi trường để hệ thống hoạt động trong điều kiện thực tế.
- Xây dựng quy trình đăng bài tập trung cho nhiều kênh mạng xã hội.

### Mekong TH Holding Landing Page

Landing page giới thiệu doanh nghiệp Mekong TH Holding. Dự án tập trung vào giao diện rõ ràng, bố cục dễ đọc, hình ảnh thương hiệu và trải nghiệm responsive để website hiển thị tốt trên desktop lẫn mobile.

Điểm chính:

- Tổ chức nội dung thành các khối giới thiệu, hình ảnh và lời kêu gọi hành động.
- Tối ưu bố cục để người dùng nắm được thông tin doanh nghiệp nhanh chóng.
- Triển khai website production tại [mekongthholding.com](https://www.mekongthholding.com/).

## Công nghệ

- HTML, CSS
- GitHub Pages
- AI / ML: RAG, GNN, FAISS, Gemini API, Computer Vision
- Backend / Deploy: Django, REST API, Docker, self-hosting
