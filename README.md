# Trananh04.github.io

Portfolio cá nhân của Trần Tuấn Anh, Junior AI Engineer tập trung vào Voice AI, TTS fine-tuning, voice cloning, audio data pipelines, LLM integration và triển khai mô hình trên hạ tầng GPU.

Website được viết bằng HTML/CSS thuần và deploy qua GitHub Pages.

## Thông tin liên hệ

- Email: [anhtank47@gmail.com](mailto:anhtank47@gmail.com)
- Phone: +84 961 695 448
- GitHub: [github.com/Trananh04](https://github.com/Trananh04)
- GitHub AI projects: [github.com/nt204](https://github.com/nt204)
- Website: [Trananh04.github.io](https://Trananh04.github.io)

## Kinh nghiệm

### AI Engineer, Mekong Holding

On-site, Hanoi · Aug 2025 - Present

- Fine-tune multilingual Text-to-Speech models for advertising content in Vietnamese, Thai, Indonesian and other Southeast Asian languages.
- Build audio data pipelines for collection, cleaning, augmentation and dataset versioning.
- Deploy Voice AI demos on GPU servers with Gradio interfaces.
- Manage training and inference environments using Linux CLI, Docker and GPU-based workflows.

## Dự án nổi bật

### OmniVoice - End-to-End Voice Cloning & TTS System

Demo: <http://76.13.179.76:7860/>

Hệ thống Voice AI end-to-end cho voice cloning và Text-to-Speech, bao gồm audio preprocessing, inference workflow và Gradio demo cho người dùng cuối.

- Triển khai mô hình trên RunPod GPU infrastructure.
- Expose web interface để test real-time voice generation.
- Thêm inference controls để điều chỉnh speech quality/accuracy, generation speed và speed-quality trade-off.
- Technologies: Python, PyTorch, Gradio, RunPod, Linux, TTS, Voice Cloning.

### VoxCPM Fine-Tuning - Vietnamese Voice Cloning

GitHub: <https://github.com/nt204/voxcpm_ft>

Fine-tune VoxCPM-1.5-VN với LoRA trên Kaggle GPU để hỗ trợ Vietnamese voice cloning có emotional styles.

- Tối ưu quy trình fine-tuning bằng LoRA để giảm chi phí huấn luyện.
- Cấu hình `cfg_value` và `inference_timesteps` để điều chỉnh speech quality và generation behavior.
- Technologies: Python, PyTorch, LoRA fine-tuning, Hugging Face, Kaggle GPU.

### mktask - AI-Powered Project Management Platform

GitHub: <https://github.com/Trananh04/mktask>

Nền tảng quản lý dự án open-source tích hợp AI cho natural-language task operations và automated project planning.

- Xây dựng AI Project Planner để sinh draft project structures, tasks, estimates và sprints từ text requirements.
- Tích hợp OpenAI, Anthropic, Gemini, Ollama và OpenRouter.
- Technologies: TypeScript, Next.js, NestJS, PostgreSQL, Redis, Prisma, Docker.

### Age & Gender Prediction - Transfer Learning with CNNs

GitHub: <https://github.com/nt204/age-gender-prediction>

Dự án multi-task learning trên UTKFace cho age regression và gender classification.

- Đánh giá ResNet50, VGG16 và EfficientNetB0 trên ảnh khuôn mặt 224 x 224.
- Đạt 94.14% gender accuracy và 9.05 age MAE với ResNet50.
- Technologies: Python, TensorFlow/Keras, Transfer Learning, Jupyter Notebook.

## Công nghệ chính

- Programming: Python, TypeScript, SQL, Bash/Shell
- Machine Learning: PyTorch, TensorFlow/Keras, scikit-learn, Transfer Learning, LoRA fine-tuning, Hugging Face Transformers
- Voice AI / NLP: TTS systems, voice cloning, audio data pipelines, tokenization, LLM integration
- MLOps / Deployment: Docker, Docker Compose, Gradio, RunPod, Linux CLI, GPU server management, REST API model serving
- Backend / Infrastructure: NestJS, PostgreSQL, Redis, Prisma ORM, Swagger
