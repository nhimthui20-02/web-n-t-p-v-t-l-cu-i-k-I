import type { McqQuestion } from './types';

// ĐỀ KIỂM TRA CUỐI HỌC KÌ I — CHÍNH XÁC 30 CÂU TRẮC NGHIỆM ĐỘC LẬP (KHÔNG TRÙNG CÂU ÔN TẬP)
// Cấu trúc:
// Câu 1–10: Nhận biết (10 câu)
// Câu 11–20: Thông hiểu (10 câu)
// Câu 21–27: Vận dụng (7 câu)
// Câu 28–30: Vận dụng cao (3 câu)

export const EXAM_QUESTIONS: McqQuestion[] = [
  // ==================== NHẬN BIẾT (Câu 1 - 10) ====================
  {
    id: 'exam-01',
    level: 'nhan_biet',
    question: 'Sóng cơ học là:',
    options: [
      'Dao động cơ lan truyền trong một môi trường vật chất đàn hồi theo thời gian.',
      'Sự chuyển động tịnh tiến của các phần tử vật chất theo một hướng xác định.',
      'Sự lan truyền của các hạt vật chất trong chân không với tốc độ ánh sáng.',
      'Dao động điều hòa của một con lắc đơn đứng yên tại một điểm.',
    ],
    correctIndex: 0,
    explanation:
      'Sóng cơ học là dao động cơ lan truyền trong một môi trường vật chất (rắn, lỏng, khí) theo thời gian.',
    wrongExplanations: [
      'Đúng theo định nghĩa sóng cơ.',
      'Sai: Các phần tử vật chất không chuyển động tịnh tiến theo sóng.',
      'Sai: Sóng cơ không truyền trong chân không.',
      'Sai: Dao động tại một điểm chưa tạo thành sự lan truyền sóng.',
    ],
  },
  {
    id: 'exam-02',
    level: 'nhan_biet',
    question: 'Để phân biệt sóng ngang và sóng dọc, người ta dựa vào yếu tố nào sau đây?',
    options: [
      'Tốc độ truyền sóng và biên độ dao động của nguồn sóng.',
      'Phương dao động của các phần tử môi trường và phương truyền sóng.',
      'Tần số dao động của nguồn sóng và bước sóng.',
      'Khối lượng riêng của môi trường và nhiệt độ môi trường.',
    ],
    correctIndex: 1,
    explanation:
      'Tiêu chí phân biệt sóng ngang và sóng dọc là góc giữa phương dao động của các phần tử môi trường và phương truyền sóng (vuông góc là sóng ngang, trùng phương là sóng dọc).',
    wrongExplanations: [
      'Sai.',
      'Đúng.',
      'Sai.',
      'Sai.',
    ],
  },
  {
    id: 'exam-03',
    level: 'nhan_biet',
    question: 'Sóng ngang KHÔNG truyền được trong môi trường nào dưới đây?',
    options: [
      'Trong một thanh đồng đặc.',
      'Trên bề mặt hồ nước.',
      'Trong lòng khối chất khí (như không khí).',
      'Trong một sợi dây thép căng ngang.',
    ],
    correctIndex: 2,
    explanation:
      'Sóng ngang chỉ truyền được trong chất rắn và trên bề mặt chất lỏng, không truyền được trong chất khí và bên trong lòng chất lỏng.',
    wrongExplanations: ['Sai.', 'Sai.', 'Đúng.', 'Sai.'],
  },
  {
    id: 'exam-04',
    level: 'nhan_biet',
    question: 'Bước sóng λ của một sóng hình sin là:',
    options: [
      'Khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động cùng pha.',
      'Khoảng cách giữa hai điểm bất kì trên phương truyền sóng dao động ngược pha.',
      'Quãng đường sóng truyền đi được trong thời gian một giây.',
      'Độ dài cực đại mà phần tử môi trường đạt được khi dao động.',
    ],
    correctIndex: 0,
    explanation:
      'Bước sóng là khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động cùng pha (cũng là quãng đường sóng truyền đi trong 1 chu kì).',
    wrongExplanations: ['Đúng.', 'Sai.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-05',
    level: 'nhan_biet',
    question: 'Khoảng tần số của âm thanh mà tai người bình thường có thể nghe được nằm trong khoảng:',
    options: [
      'Từ 0 Hz đến 16 Hz.',
      'Từ 16 Hz đến 20 000 Hz.',
      'Lớn hơn 20 000 Hz.',
      'Từ 200 Hz đến 2 000 Hz.',
    ],
    correctIndex: 1,
    explanation:
      'Âm nghe được có tần số nằm trong khoảng từ 16 Hz đến 20 000 Hz (dưới 16 Hz là hạ âm, trên 20 000 Hz là siêu âm).',
    wrongExplanations: ['Sai (đây là hạ âm).', 'Đúng.', 'Sai (đây là siêu âm).', 'Sai (thiếu dải tần nghe được).'],
  },
  {
    id: 'exam-06',
    level: 'nhan_biet',
    question: 'Sóng âm phát ra từ loa truyền trong không khí đến tai người nghe thuộc loại:',
    options: ['Sóng ngang.', 'Sóng dọc.', 'Sóng điện từ.', 'Sóng dừng cố định.'],
    correctIndex: 1,
    explanation:
      'Không khí là chất khí nên chỉ truyền được sóng dọc; sóng âm truyền trong không khí và chất lỏng là sóng dọc.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-07',
    level: 'nhan_biet',
    question: 'Khi sóng cơ truyền từ không khí vào nước, đại lượng nào sau đây KHÔNG thay đổi?',
    options: [
      'Tốc độ truyền sóng.',
      'Bước sóng.',
      'Tần số sóng.',
      'Cường độ âm.',
    ],
    correctIndex: 2,
    explanation:
      'Tần số (và chu kì) của sóng chỉ phụ thuộc vào nguồn phát sóng nên luôn không đổi khi sóng truyền từ môi trường này sang môi trường khác.',
    wrongExplanations: ['Sai.', 'Sai.', 'Đúng.', 'Sai.'],
  },
  {
    id: 'exam-08',
    level: 'nhan_biet',
    question: 'Hệ thức nào sau đây biểu diễn đúng mối liên hệ giữa bước sóng λ, tốc độ truyền sóng v, chu kì T và tần số f?',
    options: [
      'λ = v / T = v·f',
      'λ = v·T = v / f',
      'λ = T / v = 1 / (v·f)',
      'λ = f / v = 1 / (v·T)',
    ],
    correctIndex: 1,
    explanation:
      'Bước sóng là quãng đường sóng đi được trong một chu kì T, nên λ = v·T. Vì f = 1/T nên λ = v/f.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-09',
    level: 'nhan_biet',
    question: 'Trong quá trình lan truyền sóng cơ, sóng KHÔNG truyền theo đại lượng nào sau đây?',
    options: [
      'Năng lượng dao động.',
      'Pha dao động.',
      'Trạng thái dao động.',
      'Các phần tử vật chất của môi trường.',
    ],
    correctIndex: 3,
    explanation:
      'Quá trình truyền sóng là quá trình truyền năng lượng và truyền pha (trạng thái) dao động; các phần tử vật chất chỉ dao động tại chỗ quanh vị trí cân bằng.',
    wrongExplanations: ['Sai.', 'Sai.', 'Sai.', 'Đúng.'],
  },
  {
    id: 'exam-10',
    level: 'nhan_biet',
    question: 'Xét bản chất vật lí, nguồn phát sóng cơ học chính là:',
    options: [
      'Một môi trường chân không tuyệt đối.',
      'Nguồn cung cấp dao động và nguồn năng lượng ban đầu cho môi trường.',
      'Một vật đứng yên tuyệt đối không có ngoại lực tác dụng.',
      'Nơi các phần tử môi trường bị đẩy đi mất hẳn khỏi vị trí ban đầu.',
    ],
    correctIndex: 1,
    explanation:
      'Nguồn sóng là vật dao động đóng vai trò cung cấp năng lượng ban đầu để kích thích dao động lan truyền trong môi trường.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },

  // ==================== THÔNG HIỂU (Câu 11 - 20) ====================
  {
    id: 'exam-11',
    level: 'thong_hieu',
    question:
      'Một chiếc lá nổi trên mặt hồ có sóng nước lăn tăn truyền qua theo hướng từ Bắc vào Nam. Quan sát chiếc lá ta thấy:',
    options: [
      'Chiếc lá bị cuốn trôi nhanh về phía Nam với tốc độ bằng tốc độ sóng.',
      'Chiếc lá nhấp nhô lên xuống tại chỗ theo phương thẳng đứng.',
      'Chiếc lá dao động qua lại theo phương Bắc – Nam trên mặt nước.',
      'Chiếc lá đứng yên hoàn toàn, không dao động.',
    ],
    correctIndex: 1,
    explanation:
      'Sóng trên mặt nước là sóng ngang: các phần tử nước và chiếc lá dao động theo phương thẳng đứng (vuông góc với phương truyền sóng Bắc – Nam) quanh vị trí cân bằng tại chỗ.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-12',
    level: 'thong_hieu',
    question:
      'Nếu tăng tần số dao động của nguồn phát sóng trên một sợi dây căng cố định lên gấp đôi (biết tốc độ truyền sóng trên dây không đổi), thì bước sóng trên dây sẽ:',
    options: [
      'Tăng lên 2 lần.',
      'Không thay đổi.',
      'Giảm đi 2 lần.',
      'Tăng lên 4 lần.',
    ],
    correctIndex: 2,
    explanation:
      'Từ công thức λ = v/f, khi v không đổi và f tăng lên 2 lần thì bước sóng λ giảm đi 2 lần.',
    wrongExplanations: ['Sai.', 'Sai.', 'Đúng.', 'Sai.'],
  },
  {
    id: 'exam-13',
    level: 'thong_hieu',
    question:
      'Một sóng cơ truyền trong một môi trường với tốc độ v = 120 m/s và có tần số f = 60 Hz. Bước sóng của sóng này bằng:',
    options: ['0,5 m', '2,0 m', '7200 m', '60 m'],
    correctIndex: 1,
    explanation: 'Áp dụng λ = v/f = 120 / 60 = 2,0 m.',
    wrongExplanations: ['Sai (lấy nhầm f/v).', 'Đúng.', 'Sai (nhân v·f).', 'Sai.'],
  },
  {
    id: 'exam-14',
    level: 'thong_hieu',
    question:
      'Trên một sợi dây rất dài có sóng ngang truyền theo chiều dương trục Ox. Tại thời điểm t, phần tử dây tại điểm M đang ở biên dương. Điểm N nằm cách M một đoạn bằng nửa bước sóng (λ/2) dọc theo dây lúc đó đang ở:',
    options: [
      'Vị trí cân bằng và đang đi lên.',
      'Vị trí cân bằng và đang đi xuống.',
      'Biên dương.',
      'Biên âm.',
    ],
    correctIndex: 3,
    explanation:
      'Hai điểm trên cùng phương truyền sóng cách nhau λ/2 luôn dao động ngược pha nhau. Khi M ở biên dương thì N ở biên âm.',
    wrongExplanations: ['Sai.', 'Sai.', 'Sai.', 'Đúng.'],
  },
  {
    id: 'exam-15',
    level: 'thong_hieu',
    question:
      'So sánh sự truyền sóng ánh sáng và sóng âm trong tự nhiên, nhận định nào sau đây đúng?',
    options: [
      'Cả sóng ánh sáng và sóng âm đều không truyền được trong chân không.',
      'Sóng ánh sáng truyền được trong chân không, còn sóng âm thì không.',
      'Sóng âm truyền được trong chân không, còn sóng ánh sáng chỉ truyền trong không khí.',
      'Sóng âm trong không khí là sóng ngang, còn sóng ánh sáng là sóng dọc.',
    ],
    correctIndex: 1,
    explanation:
      'Sóng ánh sáng là sóng điện từ nên truyền được trong chân không; sóng âm là sóng cơ nên chỉ truyền trong môi trường vật chất đàn hồi (rắn, lỏng, khí).',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-16',
    level: 'thong_hieu',
    question:
      'Trong một sóng dọc đang lan truyền đều trên một lò xo dài, khoảng cách giữa tâm của một vùng nén và tâm của một vùng dãn liền kề với nó bằng:',
    options: ['Một bước sóng (λ).', 'Hai bước sóng (2λ).', 'Nửa bước sóng (λ/2).', 'Một phần tư bước sóng (λ/4).'],
    correctIndex: 2,
    explanation:
      'Khoảng cách giữa hai vùng nén liên tiếp là 1 bước sóng λ. Vùng dãn nằm chính giữa hai vùng nén liên tiếp nên khoảng cách từ tâm vùng nén đến tâm vùng dãn liền kề là λ/2.',
    wrongExplanations: ['Sai.', 'Sai.', 'Đúng.', 'Sai.'],
  },
  {
    id: 'exam-17',
    level: 'thong_hieu',
    question:
      'Một sóng âm có chu kì T = 2 ms truyền trong không khí với tốc độ 340 m/s. Bước sóng của âm thanh này là:',
    options: ['0,68 m', '170 m', '680 m', '0,17 m'],
    correctIndex: 0,
    explanation:
      'Đổi T = 2 ms = 0,002 s. Bước sóng λ = v·T = 340 × 0,002 = 0,68 m.',
    wrongExplanations: ['Đúng.', 'Sai.', 'Sai (quên đổi ms ra s).', 'Sai.'],
  },
  {
    id: 'exam-18',
    level: 'thong_hieu',
    question:
      'Một người ngồi trên bờ biển đếm thấy có 5 ngọn sóng liên tiếp đi qua trước mặt trong thời gian 8 s. Chu kì của sóng biển là:',
    options: ['1,6 s', '2,0 s', '4,0 s', '0,5 s'],
    correctIndex: 1,
    explanation:
      '5 ngọn sóng liên tiếp cách nhau 4 khoảng thời gian bằng nhau, mỗi khoảng ứng với 1 chu kì T. Do đó 4T = 8 s ⇒ T = 2,0 s.',
    wrongExplanations: ['Sai (chia cho 5 ngọn thay vì 4 khoảng).', 'Đúng.', 'Sai.', 'Sai (đây là tần số 0,5 Hz).'],
  },
  {
    id: 'exam-19',
    level: 'thong_hieu',
    question:
      'Một nguồn âm phát ra sóng truyền lần lượt từ không khí (v₁ = 340 m/s) vào nước (v₂ = 1500 m/s). Kết luận đúng về sự thay đổi của bước sóng là:',
    options: [
      'Bước sóng trong nước lớn hơn bước sóng trong không khí.',
      'Bước sóng trong nước nhỏ hơn bước sóng trong không khí.',
      'Bước sóng không đổi vì tần số không đổi.',
      'Bước sóng giảm xuống bằng 0 vì sóng ngang không truyền trong nước.',
    ],
    correctIndex: 0,
    explanation:
      'Do tần số f không đổi và λ = v/f, mà tốc độ truyền âm trong nước (1500 m/s) lớn hơn trong không khí (340 m/s) nên bước sóng trong nước lớn hơn trong không khí.',
    wrongExplanations: ['Đúng.', 'Sai.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-20',
    level: 'thong_hieu',
    question:
      'Trên màn hình dao động kí, đường biểu diễn dao động âm A có chiều cao từ trục cân bằng lên đỉnh gấp đôi đường biểu diễn âm B, nhưng cả hai đều có cùng số chu kì trên một đoạn trục thời gian t. So sánh đúng là:',
    options: [
      'Âm A có tần số lớn hơn âm B, cùng biên độ.',
      'Âm A có biên độ lớn hơn âm B, cùng tần số.',
      'Âm A có chu kì nhỏ hơn âm B và biên độ nhỏ hơn.',
      'Âm A và âm B có cùng cả biên độ lẫn tần số.',
    ],
    correctIndex: 1,
    explanation:
      'Chiều cao cực đại trên trục đứng biểu thị biên độ dao động; cùng số chu kì trong cùng một khoảng thời gian chứng tỏ chu kì và tần số bằng nhau.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },

  // ==================== VẬN DỤNG (Câu 21 - 27) ====================
  {
    id: 'exam-21',
    level: 'van_dung',
    question:
      'Một sóng cơ có bước sóng λ = 1,2 m truyền đi với tốc độ 36 m/s. Số dao động toàn phần mà một phần tử môi trường thực hiện được trong thời gian 5 s là:',
    options: ['30 dao động', '150 dao động', '180 dao động', '15 dao động'],
    correctIndex: 1,
    explanation:
      'Tần số sóng là f = v/λ = 36 / 1,2 = 30 Hz (mỗi giây thực hiện 30 dao động). Trong 5 s số dao động thực hiện được là N = f·t = 30 × 5 = 150 dao động.',
    wrongExplanations: ['Sai (đây là số dao động trong 1 s).', 'Đúng.', 'Sai (36 × 5).', 'Sai.'],
  },
  {
    id: 'exam-22',
    level: 'van_dung',
    question:
      'Trên mặt hồ, người ta đo được khoảng cách giữa 6 gợn lồi liên tiếp là 2,5 m và thời gian giữa 4 lần gợn sóng liên tiếp đập vào bờ là 1,5 s. Tốc độ truyền sóng trên mặt hồ là:',
    options: ['0,83 m/s', '1,00 m/s', '1,33 m/s', '0,75 m/s'],
    correctIndex: 1,
    explanation:
      '6 gợn lồi liên tiếp tương ứng 5 khoảng bước sóng: 5λ = 2,5 m ⇒ λ = 0,5 m. 4 lần gợn sóng liên tiếp tương ứng 3 chu kì: 3T = 1,5 s ⇒ T = 0,5 s. Vậy v = λ/T = 0,5 / 0,5 = 1,00 m/s.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-23',
    level: 'van_dung',
    question:
      'Một ống thép thẳng dài 51 m. Khi dùng búa gõ mạnh vào một đầu ống thép, một người ở đầu kia nghe thấy hai tiếng gõ truyền qua thép và qua không khí cách nhau 0,14 s. Biết tốc độ truyền âm trong không khí là 340 m/s. Tốc độ truyền âm trong thép là:',
    options: ['364 m/s', '5100 m/s', '4800 m/s', '3400 m/s'],
    correctIndex: 1,
    explanation:
      'Thời gian âm truyền trong không khí là t_kk = 51 / 340 = 0,15 s. Vì âm truyền trong thép nhanh hơn trong không khí nên t_thép = t_kk − 0,14 = 0,15 − 0,14 = 0,01 s. Tốc độ truyền âm trong thép v_thép = 51 / 0,01 = 5100 m/s.',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-24',
    level: 'van_dung',
    question:
      'Trên một sợi dây dài có sóng ngang truyền theo chiều từ M đến N với tốc độ 20 m/s, tần số 25 Hz. Hai điểm M, N cách nhau 1,4 m. Tại thời điểm phần tử tại M đang ở vị trí biên dương, phần tử tại N đang ở vị trí nào?',
    options: [
      'Vị trí cân bằng và đang đi lên.',
      'Vị trí cân bằng và đang đi xuống.',
      'Vị trí biên dương.',
      'Vị trí biên âm.',
    ],
    correctIndex: 1,
    explanation:
      'Bước sóng λ = v/f = 20 / 25 = 0,8 m. Tỉ số MN/λ = 1,4 / 0,8 = 1,75 = 1 + 3/4. Do sóng truyền từ M đến N nên N trễ pha hơn M một góc Δφ = 3π/2. Khi M ở biên dương (pha 0) thì pha của N là −3π/2 ≡ +π/2, tức N đang qua vị trí cân bằng theo chiều âm (đi xuống).',
    wrongExplanations: ['Sai.', 'Đúng.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-25',
    level: 'van_dung',
    question:
      'Âm thanh có tần số trong khoảng từ 20 Hz đến 2000 Hz truyền trong nước với tốc độ 1500 m/s. Bước sóng của các âm này trong nước nằm trong khoảng nào?',
    options: [
      'Từ 0,75 m đến 75 m.',
      'Từ 0,013 m đến 1,33 m.',
      'Từ 7,5 m đến 750 m.',
      'Từ 0,3 m đến 30 m.',
    ],
    correctIndex: 0,
    explanation:
      'Áp dụng λ = v/f: với f_max = 2000 Hz ⇒ λ_min = 1500 / 2000 = 0,75 m; với f_min = 20 Hz ⇒ λ_max = 1500 / 20 = 75 m.',
    wrongExplanations: ['Đúng.', 'Sai.', 'Sai.', 'Sai.'],
  },
  {
    id: 'exam-26',
    level: 'van_dung',
    question:
      'Một sóng dọc có tần số 40 Hz truyền trong môi trường đàn hồi với tốc độ 24 m/s. Khoảng cách giữa vị trí cân bằng của hai điểm gần nhau nhất trên cùng phương truyền sóng dao động lệch pha nhau π/3 là:',
    options: ['10 cm', '20 cm', '30 cm', '60 cm'],
    correctIndex: 0,
    explanation:
      'Bước sóng λ = v/f = 24 / 40 = 0,6 m = 60 cm. Độ lệch pha Δφ = 2π·d/λ = π/3 ⇒ d = λ/6 = 60 / 6 = 10 cm.',
    wrongExplanations: ['Đúng.', 'Sai.', 'Sai.', 'Sai (60 cm là cả bước sóng λ).'],
  },
  {
    id: 'exam-27',
    level: 'van_dung',
    question:
      'Một nguồn âm đặt trong không khí (tốc độ truyền âm 340 m/s) phát ra sóng âm có bước sóng 0,85 m. Khi sóng âm này truyền vào trong nước (tốc độ truyền âm 1480 m/s), bước sóng của âm trong nước là:',
    options: ['3,70 m', '0,195 m', '4,35 m', '1,85 m'],
    correctIndex: 0,
    explanation:
      'Tần số sóng âm là f = 340 / 0,85 = 400 Hz. Khi truyền vào nước tần số không đổi, nên bước sóng trong nước là λ_nước = 1480 / 400 = 3,70 m.',
    wrongExplanations: ['Đúng.', 'Sai.', 'Sai.', 'Sai.'],
  },

  // ==================== VẬN DỤNG CAO (Câu 28 - 30) ====================
  {
    id: 'exam-28',
    level: 'van_dung_cao',
    question:
      'Sóng ngang truyền trên mặt nước từ nguồn O với phương trình u = 4cos(ωt) (cm), bước sóng λ = 12 cm. Hai điểm P và Q trên cùng một phương truyền sóng (O nằm ngoài đoạn PQ) có khoảng cách PQ = 16 cm. Khoảng cách lớn nhất giữa hai phần tử môi trường tại P và Q khi có sóng truyền qua gần nhất với giá trị nào sau đây?',
    options: ['16,00 cm', '17,44 cm', '20,00 cm', '22,93 cm'],
    correctIndex: 1,
    explanation:
      'Độ lệch pha giữa P và Q là Δφ = 2π·16/12 = 8π/3 rad (tương đương 2π/3). Biên độ hiệu li độ thẳng đứng: Δu_max = 2A·sin(π/3) = 2·4·(√3/2) = 4√3 cm. Vì sóng ngang nên khoảng cách lớn nhất D_max = √(16² + (4√3)²) = √(256 + 48) = √304 = 4√19 ≈ 17,44 cm.',
    wrongExplanations: [
      'Sai: 16 cm là khoảng cách gần nhất khi hai phần tử có cùng li độ.',
      'Đúng: √(16² + (4√3)²) = √304 ≈ 17,44 cm.',
      'Sai.',
      'Sai (đây là 16 + 4√3 nếu tính nhầm theo công thức sóng dọc).',
    ],
  },
  {
    id: 'exam-29',
    level: 'van_dung_cao',
    question:
      'Một sóng dọc truyền trong môi trường đàn hồi với bước sóng λ = 24 cm, biên độ không đổi A = 4 cm. Hai điểm M, N nằm trên cùng phương truyền sóng có vị trí cân bằng cách nguồn lần lượt là 18 cm và 26 cm. Khoảng cách lớn nhất giữa hai phần tử M và N khi có sóng truyền qua bằng:',
    options: ['10,62 cm', '14,93 cm', '16,00 cm', '12,00 cm'],
    correctIndex: 1,
    explanation:
      'Khoảng cách vị trí cân bằng d = 26 − 18 = 8 cm. Độ lệch pha Δφ = 2π·8/24 = 2π/3 rad. Biên độ hiệu li độ theo phương truyền sóng: Δu_max = 2A·sin(Δφ/2) = 2·4·sin(π/3) = 4√3 ≈ 6,93 cm. Vì là sóng dọc nên khoảng cách lớn nhất D_max = d + Δu_max = 8 + 4√3 ≈ 14,93 cm.',
    wrongExplanations: [
      'Sai (tính nhầm theo Pytago √(8² + (4√3)²) dành cho sóng ngang).',
      'Đúng: Sóng dọc có D_max = d + Δu_max = 8 + 4√3 ≈ 14,93 cm.',
      'Sai (nhầm Δu_max = 2A = 8 cm).',
      'Sai.',
    ],
  },
  {
    id: 'exam-30',
    level: 'van_dung_cao',
    question:
      'Một sóng ngang hình sin truyền trên sợi dây dọc theo chiều dương trục Ox với tốc độ v = 3 m/s. Tại thời điểm t, xét hai phần tử M và N gần nhau nhất (với x_N > x_M) có vị trí cân bằng cách nhau 10 cm, đang cùng có li độ u_M = u_N = 3 cm (biết biên độ sóng A = 6 cm), trong đó M đang đi lên còn N đang đi xuống. Bước sóng và tần số của sóng là:',
    options: [
      'λ = 30 cm; f = 10 Hz.',
      'λ = 15 cm; f = 20 Hz.',
      'λ = 20 cm; f = 15 Hz.',
      'λ = 12 cm; f = 25 Hz.',
    ],
    correctIndex: 1,
    explanation:
      'Vì u_M = u_N = A/2 = 3 cm và sóng truyền theo +Ox: điểm M đi lên nằm ở sườn dốc xuống (tọa độ pha kx_M = π/3), còn điểm N đi xuống nằm ở sườn dốc lên phía sau (gần nhất có kx_N = 5π/3). Suy ra độ lệch pha k(x_N − x_M) = 5π/3 − π/3 = 4π/3 = 2π·d/λ ⇒ 2d/λ = 4/3 ⇒ λ = 1,5·d = 15 cm = 0,15 m. Tần số f = v/λ = 3 / 0,15 = 20 Hz.',
    wrongExplanations: [
      'Sai: Trường hợp λ = 30 cm ứng với M đi xuống và N đi lên (khoảng cách bằng λ/3 qua đỉnh sóng).',
      'Đúng: d = 2λ/3 = 10 cm ⇒ λ = 15 cm và f = 3 / 0,15 = 20 Hz.',
      'Sai.',
      'Sai.',
    ],
  },
];
