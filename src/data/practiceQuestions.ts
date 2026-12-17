import type { McqQuestion } from './types';

// Ngân hàng câu hỏi Ôn tập kiến thức (gồm các câu từ tài liệu PDF + câu bổ sung bám sát SGK Vật lí 11 KNTT)
export const PRACTICE_QUESTIONS: McqQuestion[] = [
  // ================= NHẬN BIẾT (10 câu từ PDF) =================
  {
    id: 'prac-nb-1',
    level: 'nhan_biet',
    source: 'Tài liệu ôn tập – Câu 1',
    question: 'Chọn câu đúng khi nói về sóng dọc:',
    options: [
      'Sóng dọc là sóng truyền dọc theo một sợi dây.',
      'Sóng dọc là sóng truyền theo phương thẳng đứng, còn sóng ngang là sóng truyền theo phương nằm ngang.',
      'Sóng dọc là sóng trong đó phương dao động (của các phần tử của môi trường) trùng với phương truyền sóng.',
      'Sóng dọc là sóng truyền theo trục tung, còn sóng ngang là sóng truyền theo trục hoành.',
    ],
    correctIndex: 2,
    explanation:
      'Sóng dọc được định nghĩa dựa trên mối quan hệ giữa phương dao động và phương truyền sóng: phương dao động của các phần tử môi trường trùng với phương truyền sóng.',
    wrongExplanations: [
      'Sai: Sóng truyền trên sợi dây thường là sóng ngang (các phần tử dây dao động vuông góc với sợi dây), không gọi tên theo "truyền dọc sợi dây".',
      'Sai: Việc phân biệt sóng dọc và sóng ngang không dựa vào phương thẳng đứng hay nằm ngang trong không gian mà dựa vào phương dao động so với phương truyền sóng.',
      'Đúng: Đây là định nghĩa chuẩn xác của sóng dọc.',
      'Sai: Trục tung hay trục hoành chỉ là hệ tọa độ quy ước, không phải tiêu chí phân loại sóng dọc và sóng ngang.',
    ],
  },
  {
    id: 'prac-nb-2',
    level: 'nhan_biet',
    source: 'Đề thi THPT QG 2017 – Câu 2',
    question: 'Trong sóng cơ, sóng dọc truyền được trong các môi trường nào?',
    options: [
      'Rắn, lỏng và chân không.',
      'Rắn, lỏng, khí.',
      'Rắn, khí và chân không.',
      'Lỏng, khí và chân không.',
    ],
    correctIndex: 1,
    explanation:
      'Sóng dọc là sóng cơ nên cần môi trường vật chất đàn hồi (rắn, lỏng, khí) để truyền đi và không truyền được trong chân không.',
    wrongExplanations: [
      'Sai: Sóng cơ nói chung và sóng dọc nói riêng không truyền được trong chân không vì chân không không có phần tử vật chất đàn hồi.',
      'Đúng: Sóng dọc truyền được trong cả ba môi trường rắn, lỏng và khí.',
      'Sai: Có chứa chân không – sóng cơ không truyền được trong chân không.',
      'Sai: Có chứa chân không và thiếu môi trường chất rắn.',
    ],
  },
  {
    id: 'prac-nb-3',
    level: 'nhan_biet',
    source: 'Đề TN 2008 – Câu 3',
    question: 'Khi nói về sóng, phát biểu nào dưới đây là sai?',
    options: [
      'Sóng ngang là sóng mà phương dao động của các phần tử vật chất nơi sóng truyền qua vuông góc với phương truyền sóng.',
      'Khi sóng truyền đi, các phần tử vật chất nơi sóng truyền qua cùng truyền đi theo sóng.',
      'Sóng cơ không truyền được trong chân không.',
      'Sóng dọc là sóng mà phương dao động của các phần tử vật chất nơi sóng truyền qua trùng với phương truyền sóng.',
    ],
    correctIndex: 1,
    explanation:
      'Khi sóng cơ truyền đi, các phần tử vật chất chỉ dao động tại chỗ quanh vị trí cân bằng của chúng chứ không truyền đi theo sóng; chỉ có pha dao động và năng lượng được truyền đi.',
    wrongExplanations: [
      'Phát biểu A đúng theo định nghĩa sóng ngang.',
      'Đây là phát biểu SAI (đáp án cần chọn): Các phần tử vật chất không di chuyển theo sóng mà chỉ dao động tại chỗ.',
      'Phát biểu C đúng: Sóng cơ cần môi trường vật chất đàn hồi nên không truyền được trong chân không.',
      'Phát biểu D đúng theo định nghĩa sóng dọc.',
    ],
  },
  {
    id: 'prac-nb-4',
    level: 'nhan_biet',
    source: 'Đề TN 2008 – Câu 4',
    question: 'Khi nói về sóng, phát biểu nào sau đây là sai?',
    options: [
      'Quá trình truyền sóng cơ là quá trình truyền năng lượng.',
      'Sóng cơ lan truyền trên mặt nước là sóng ngang.',
      'Sóng âm truyền trong không khí là sóng dọc.',
      'Sóng cơ truyền được trong tất cả các môi trường rắn, lỏng, khí và chân không.',
    ],
    correctIndex: 3,
    explanation:
      'Sóng cơ chỉ truyền được trong các môi trường vật chất đàn hồi (rắn, lỏng, khí) và tuyệt đối không truyền được trong chân không.',
    wrongExplanations: [
      'Phát biểu A đúng: Sóng mang năng lượng lan truyền từ nguồn ra môi trường.',
      'Phát biểu B đúng: Trên bề mặt chất lỏng (mặt nước), sóng cơ là sóng ngang.',
      'Phát biểu C đúng: Trong chất khí và chất lỏng, sóng âm truyền đi dưới dạng sóng dọc.',
      'Đây là phát biểu SAI (đáp án cần chọn): Sóng cơ không truyền được trong chân không.',
    ],
  },
  {
    id: 'prac-nb-5',
    level: 'nhan_biet',
    source: 'Tài liệu ôn tập – Câu 5',
    question: 'Phát biểu nào sau đây là sai khi nói về quá trình truyền sóng?',
    options: [
      'Quá trình truyền sóng là quá trình truyền dao động trong môi trường đàn hồi.',
      'Quá trình truyền sóng là quá trình truyền năng lượng.',
      'Quá trình truyền sóng là quá trình truyền pha dao động.',
      'Quá trình truyền sóng là quá trình truyền các phần tử vật chất.',
    ],
    correctIndex: 3,
    explanation:
      'Quá trình truyền sóng truyền trạng thái (pha) dao động và năng lượng, không truyền đi các phần tử vật chất của môi trường.',
    wrongExplanations: [
      'Phát biểu A đúng về bản chất lan truyền dao động của sóng cơ.',
      'Phát biểu B đúng: Quá trình truyền sóng luôn kèm theo sự truyền năng lượng.',
      'Phát biểu C đúng: Các phần tử môi trường nhận dao động theo thứ tự trễ pha dần, tức là pha dao động truyền đi.',
      'Đây là phát biểu SAI (đáp án cần chọn): Các phần tử vật chất chỉ dao động quanh vị trí cân bằng cố định.',
    ],
  },
  {
    id: 'prac-nb-6',
    level: 'nhan_biet',
    source: 'Tài liệu ôn tập – Câu 6',
    question: 'Sóng ngang truyền được trong các loại môi trường nào?',
    options: [
      'Cả rắn, lỏng, khí.',
      'Chỉ truyền được trong chất rắn.',
      'Chỉ truyền được trong chất rắn và bề mặt chất lỏng.',
      'Truyền được trong môi trường rắn và lỏng.',
    ],
    correctIndex: 2,
    explanation:
      'Sóng ngang phát sinh nhờ lực đàn hồi trượt (lực liên kết ngang), do đó chỉ truyền được trong chất rắn và trên bề mặt chất lỏng.',
    wrongExplanations: [
      'Sai: Sóng ngang không truyền được trong chất khí và bên trong lòng chất lỏng.',
      'Chưa đủ: Ngoài chất rắn, sóng ngang còn truyền được trên bề mặt chất lỏng.',
      'Đúng: Sóng ngang truyền được trong chất rắn và bề mặt chất lỏng.',
      'Chưa chính xác: Sóng ngang không truyền được trong toàn bộ lòng chất lỏng mà chỉ trên bề mặt chất lỏng.',
    ],
  },
  {
    id: 'prac-nb-7',
    level: 'nhan_biet',
    source: 'SBT KNTT – Câu 7',
    question: 'Chọn câu đúng:',
    options: [
      'Sóng dọc là sóng truyền dọc theo một sợi dây.',
      'Sóng dọc là sóng truyền theo phương thẳng đứng, còn sóng ngang là sóng truyền theo phương nằm ngang.',
      'Sóng dọc là sóng trong đó phương dao động (của các phần tử môi trường) trùng với phương truyền.',
      'Sóng ngang là sóng trong đó phương dao động (của các phần tử môi trường) trùng với phương truyền.',
    ],
    correctIndex: 2,
    explanation:
      'Theo SGK Vật lí 11 KNTT, sóng dọc là sóng có phương dao động của các phần tử môi trường trùng với phương truyền sóng.',
    wrongExplanations: [
      'Sai: Sóng truyền trên dây thường là sóng ngang.',
      'Sai: Phương thẳng đứng hay nằm ngang không quyết định tên gọi sóng dọc hay sóng ngang.',
      'Đúng: Phương dao động trùng với phương truyền sóng là đặc trưng của sóng dọc.',
      'Sai: Trong sóng ngang, phương dao động vuông góc với phương truyền sóng.',
    ],
  },
  {
    id: 'prac-nb-8',
    level: 'nhan_biet',
    source: 'SBT KNTT – Câu 8',
    question: 'Tìm phát biểu sai khi nói về sóng cơ.',
    options: [
      'Bước sóng là khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động ngược pha nhau.',
      'Sóng trong đó các phần tử môi trường dao động theo phương trùng với phương truyền sóng được gọi là sóng dọc.',
      'Tại mỗi điểm của môi trường có sóng truyền qua, biên độ của sóng là biên độ dao động của phần tử môi trường.',
      'Sóng trong đó các phần tử môi trường dao động theo phương vuông góc với phương truyền sóng được gọi là sóng ngang.',
    ],
    correctIndex: 0,
    explanation:
      'Bước sóng là khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động CÙNG PHA nhau (hai điểm gần nhau nhất ngược pha cách nhau nửa bước sóng λ/2).',
    wrongExplanations: [
      'Đây là phát biểu SAI (đáp án cần chọn): Phải là dao động CÙNG PHA nhau, không phải ngược pha.',
      'Phát biểu B đúng về định nghĩa sóng dọc.',
      'Phát biểu C đúng về biên độ của sóng tại một điểm.',
      'Phát biểu D đúng về định nghĩa sóng ngang.',
    ],
  },
  {
    id: 'prac-nb-9',
    level: 'nhan_biet',
    source: 'SBT KNTT – Câu 9',
    question: 'Sóng cơ không truyền được trong:',
    options: ['Chân không', 'Không khí', 'Nước', 'Kim loại'],
    correctIndex: 0,
    explanation:
      'Sóng cơ cần có sự tương tác đàn hồi giữa các phần tử vật chất để lan truyền, nên không truyền được trong chân không.',
    wrongExplanations: [
      'Đúng: Chân không không có vật chất đàn hồi nên sóng cơ không thể truyền qua.',
      'Sai: Không khí là chất khí, sóng dọc (như sóng âm) truyền được bình thường.',
      'Sai: Nước là chất lỏng, truyền được cả sóng dọc bên trong và sóng ngang trên bề mặt.',
      'Sai: Kim loại là chất rắn, truyền được cả sóng dọc và sóng ngang.',
    ],
  },
  {
    id: 'prac-nb-10',
    level: 'nhan_biet',
    source: 'Tài liệu ôn tập – Câu 10',
    question: 'Phát biểu nào sau đây về sóng không đúng?',
    options: [
      'Sóng là quá trình lan truyền dao động trong một môi trường liên tục.',
      'Sóng ngang là sóng có các phần tử dao động theo phương ngang.',
      'Sóng dọc là sóng có các phần tử dao động theo phương trùng với phương truyền sóng.',
      'Bước sóng là quãng đường sóng truyền đi được trong một chu kì.',
    ],
    correctIndex: 1,
    explanation:
      'Sóng ngang là sóng có các phần tử dao động theo phương VUÔNG GÓC với phương truyền sóng, không phải "theo phương ngang" (ví dụ sóng mặt nước truyền theo phương ngang nhưng phần tử nước dao động theo phương thẳng đứng).',
    wrongExplanations: [
      'Phát biểu A đúng về bản chất sóng cơ.',
      'Đây là phát biểu KHÔNG ĐÚNG (đáp án cần chọn): Phương dao động phải vuông góc với phương truyền sóng.',
      'Phát biểu C đúng về định nghĩa sóng dọc.',
      'Phát biểu D đúng về định nghĩa bước sóng λ = v·T.',
    ],
  },

  // ================= THÔNG HIỂU (5 câu) =================
  {
    id: 'prac-th-1',
    level: 'thong_hieu',
    source: 'Tài liệu ôn tập – Câu 11',
    question:
      'Cho mũi nhọn P chạm nước và dao động theo phương thẳng đứng để tạo sóng ngang trên mặt nước. Kết luận đúng:',
    options: [
      'Khi có sóng truyền tới các phần tử nước dao động theo phương vuông góc với phương truyền sóng.',
      'Khi có sóng truyền tới miếng xốp trên mặt nước, miếng xốp bị đẩy đi xa theo chiều truyền.',
      'Khi có sóng truyền tới miếng xốp trên mặt nước, miếng xốp dao động xung quanh vị trí cân bằng theo phương vuông góc với phương thẳng đứng.',
      'Khi có sóng truyền tới, các phần tử nước không dao động mà đứng yên tại chỗ.',
    ],
    correctIndex: 0,
    explanation:
      'Mũi nhọn P dao động theo phương thẳng đứng tạo ra sóng ngang lan truyền theo phương nằm ngang trên mặt nước, nên các phần tử nước (và miếng xốp) dao động theo phương thẳng đứng — tức vuông góc với phương truyền sóng.',
    wrongExplanations: [
      'Đúng: Phương dao động (thẳng đứng) vuông góc với phương truyền sóng trên mặt nước (nằm ngang).',
      'Sai: Sóng chỉ truyền dao động và năng lượng, không cuốn vật chất (miếng xốp) trôi đi xa theo chiều truyền.',
      'Sai: Miếng xốp dao động theo phương thẳng đứng (nhấp nhô lên xuống), không phải vuông góc với phương thẳng đứng.',
      'Sai: Khi có sóng truyền tới, các phần tử nước nhận năng lượng và dao động quanh vị trí cân bằng của chúng.',
    ],
  },
  {
    id: 'prac-th-2',
    level: 'thong_hieu',
    source: 'Tài liệu ôn tập – Câu 12',
    diagramId: 'wave_motion_abcde',
    question:
      'Hình dạng sóng truyền theo chiều dương trục Ox ở một thời điểm có dạng như hình vẽ, ngay sau thời điểm đó chiều chuyển động của các điểm A, B, C, D và E là:',
    options: [
      'Điểm B, C và E đi xuống còn A và D đi lên.',
      'Điểm A, B và E đi xuống còn điểm C và D đi lên.',
      'Điểm A và D đi xuống còn điểm B, C và E đi lên.',
      'Điểm C và D đi xuống và A, B và E đi lên.',
    ],
    correctIndex: 2,
    explanation:
      'Khi sóng truyền theo chiều dương trục Ox (sang phải), ta tịnh tiến nhẹ đồ thị sóng sang phải: các điểm nằm trên sườn dốc đi xuống (như B, C, E) sẽ có li độ tăng lên (đi lên); các điểm nằm trên sườn dốc đi lên (như A, D) sẽ có li độ giảm xuống (đi xuống).',
    wrongExplanations: [
      'Sai: B, C, E đều nằm ở sườn trước đỉnh/sau đỉnh có độ dốc âm nên ngay sau đó chúng đi lên, không phải đi xuống.',
      'Sai: B và E đang đi lên, còn D đang đi xuống.',
      'Đúng: A và D nằm trên đoạn đồ thị đang dốc lên (từ trái sang phải) nên đi xuống; B, C và E nằm trên đoạn dốc xuống nên đi lên.',
      'Sai: C đang đi lên còn A đang đi xuống.',
    ],
  },
  {
    id: 'prac-th-3',
    level: 'thong_hieu',
    source: 'Bổ sung Vật lí 11 KNTT',
    question:
      'Khi một sóng âm truyền từ không khí vào nước, đại lượng nào của sóng tăng lên?',
    options: [
      'Tần số và chu kì.',
      'Tốc độ truyền sóng và bước sóng.',
      'Chỉ có tần số tăng, bước sóng không đổi.',
      'Biên độ dao động và tần số.',
    ],
    correctIndex: 1,
    explanation:
      'Tần số f do nguồn sóng quyết định nên không đổi khi truyền qua các môi trường. Tốc độ truyền âm trong nước (~1500 m/s) lớn hơn trong không khí (~340 m/s), suy ra bước sóng λ = v/f cũng tăng theo.',
    wrongExplanations: [
      'Sai: Tần số và chu kì chỉ phụ thuộc vào nguồn phát sóng, không đổi khi truyền sang môi trường khác.',
      'Đúng: Tốc độ truyền âm trong nước lớn hơn trong không khí, do đó bước sóng λ = v/f cũng tăng lên.',
      'Sai: Ngược lại, tần số không đổi còn bước sóng thay đổi theo tốc độ truyền sóng.',
      'Sai: Tần số không đổi và biên độ sóng thực tế thường giảm do hấp thụ năng lượng.',
    ],
  },
  {
    id: 'prac-th-4',
    level: 'thong_hieu',
    source: 'Bổ sung Vật lí 11 KNTT',
    question:
      'Trong thí nghiệm tạo sóng dọc trên một lò xo dài nằm ngang, đặc điểm nào sau đây đúng với chuyển động của một vòng lò xo bất kì khi sóng truyền qua?',
    options: [
      'Vòng lò xo dịch chuyển tịnh tiến đều từ đầu này sang đầu kia của lò xo.',
      'Vòng lò xo dao động lên xuống theo phương thẳng đứng.',
      'Vòng lò xo dao động qua lại quanh vị trí cân bằng theo phương nằm ngang trùng với trục lò xo.',
      'Vòng lò xo đứng yên ở vị trí cân bằng sau khi phần sóng đầu tiên đi qua.',
    ],
    correctIndex: 2,
    explanation:
      'Sóng trên lò xo là sóng dọc, nên mỗi vòng lò xo dao động qua lại quanh vị trí cân bằng của chính nó dọc theo trục của lò xo.',
    wrongExplanations: [
      'Sai: Các phần tử môi trường (vòng lò xo) không chạy dọc theo lò xo mà chỉ dao động tại chỗ.',
      'Sai: Dao động theo phương thẳng đứng là sóng ngang, không phải sóng dọc trên lò xo.',
      'Đúng: Phương dao động trùng với phương truyền sóng (trục lò xo).',
      'Sai: Khi sóng liên tục truyền qua, vòng lò xo tiếp tục dao động điều hòa chứ không đứng yên.',
    ],
  },
  {
    id: 'prac-th-5',
    level: 'thong_hieu',
    source: 'Bổ sung Vật lí 11 KNTT',
    question:
      'Một sóng cơ truyền theo phương ngang với chu kì T = 0,04 s. Khoảng cách giữa hai điểm gần nhau nhất trên cùng phương truyền sóng dao động ngược pha là 0,5 m. Tốc độ truyền sóng bằng:',
    options: ['12,5 m/s', '25 m/s', '50 m/s', '0,04 m/s'],
    correctIndex: 1,
    explanation:
      'Hai điểm gần nhau nhất trên cùng phương truyền sóng dao động ngược pha cách nhau nửa bước sóng: λ/2 = 0,5 m ⇒ λ = 1,0 m. Tốc độ truyền sóng v = λ/T = 1,0 / 0,04 = 25 m/s.',
    wrongExplanations: [
      'Sai: Bạn đã lấy nhầm d = 0,5 m làm bước sóng λ (0,5 / 0,04 = 12,5 m/s). Thực tế 0,5 m mới là nửa bước sóng.',
      'Đúng: λ = 2 × 0,5 = 1,0 m ⇒ v = λ/T = 1,0 / 0,04 = 25 m/s.',
      'Sai: Giá trị 50 m/s gấp đôi kết quả đúng.',
      'Sai: Đây là giá trị của chu kì, không phải tốc độ truyền sóng.',
    ],
  },

  // ================= VẬN DỤNG (5 câu gồm 3 câu từ PDF + 2 câu bổ sung) =================
  {
    id: 'prac-vd-1',
    level: 'van_dung',
    source: 'SBT KNTT – Câu 1 Vận dụng',
    question:
      'Một sóng ngang có tần số 100 Hz truyền trên một sợi dây nằm ngang với tốc độ 60 m/s, qua điểm A rồi đến điểm B cách nhau 7,95 m. Tại một thời điểm nào đó A có li độ âm và đang chuyển động đi lên thì điểm B đang có li độ:',
    options: [
      'âm và đang đi xuống.',
      'âm và đang đi lên.',
      'dương và đang đi lên.',
      'dương và đang đi xuống.',
    ],
    correctIndex: 0,
    explanation:
      'Bước sóng λ = v/f = 60/100 = 0,6 m. Tỉ số d/λ = 7,95/0,6 = 13,25 = 13 + 1/4, suy ra B trễ pha hơn A một góc Δφ = π/2. Khi A có li độ âm và đang đi lên (góc phần tư III), thì pha của B ở góc phần tư II (lùi π/2), ứng với li độ âm và đang đi xuống.',
    wrongExplanations: [
      'Đúng: Δφ = 26π + π/2 nên B trễ pha π/2 so với A. Từ góc phần tư III lùi lại π/2 là góc phần tư II: li độ âm và đi xuống.',
      'Sai: Nếu B cùng pha với A (cách nhau số nguyên lần bước sóng) mới âm và đi lên; ở đây d = 13,25λ.',
      'Sai: Khi A đi lên ở li độ âm, điểm sớm pha hơn A góc π/2 mới có li độ dương đi lên; còn B trễ pha hơn A.',
      'Sai: Li độ dương và đi xuống tương ứng với góc phần tư I, tức sớm pha hơn A góc π.',
    ],
  },
  {
    id: 'prac-vd-2',
    level: 'van_dung',
    source: 'SBT KNTT – Câu 2 Vận dụng',
    diagramId: 'tuning_fork_sound',
    question:
      'Mũi tên nào mô tả đúng hướng dao động của các phần tử môi trường khi sóng âm truyền từ âm thoa dọc theo trục x như hình vẽ?',
    options: ['↑', '↓', '→', '↔'],
    correctIndex: 3,
    explanation:
      'Sóng âm trong không khí là sóng dọc. Các phần tử không khí dao động qua lại (nén – dãn) quanh vị trí cân bằng dọc theo phương truyền sóng Ox, được biểu diễn đúng bằng mũi tên hai chiều ↔.',
    wrongExplanations: [
      'Sai: Mũi tên ↑ chỉ một chiều vuông góc với phương truyền sóng (đặc trưng cho sóng ngang, không phải sóng âm trong không khí).',
      'Sai: Mũi tên ↓ vuông góc với phương truyền sóng và chỉ một chiều.',
      'Sai: Mũi tên → là chiều truyền sóng, không phải dao động qua lại quanh vị trí cân bằng của phần tử môi trường.',
      'Đúng: Phần tử môi trường dao động qua lại hai chiều dọc theo phương truyền sóng (↔).',
    ],
  },
  {
    id: 'prac-vd-3',
    level: 'van_dung',
    source: 'SBT KNTT – Câu 3 Vận dụng',
    diagramId: 'tuning_fork_sound',
    question:
      'Nếu tốc độ truyền sóng âm trong hình vẽ là 340 m/s thì tần số của sóng khoảng:',
    options: ['566,7 Hz.', '204 Hz.', '0,00176 Hz.', '0,176 Hz.'],
    correctIndex: 0,
    explanation:
      'Từ hình vẽ, các vùng không khí nén liên tiếp nằm tại x = 0 m; x = 0,60 m; x = 1,2 m. Khoảng cách giữa hai vùng nén liên tiếp chính là bước sóng λ = 0,60 m. Suy ra tần số f = v/λ = 340 / 0,60 ≈ 566,7 Hz.',
    wrongExplanations: [
      'Đúng: λ = 0,60 m và v = 340 m/s ⇒ f = 340 / 0,60 ≈ 566,7 Hz.',
      'Sai: 204 là kết quả của phép nhân nhầm v × λ (340 × 0,60), đúng phải là phép chia v/λ.',
      'Sai: 0,00176 là chu kì T = λ/v = 0,60 / 340 ≈ 0,00176 s, không phải tần số.',
      'Sai: Sai khi đọc giá trị bước sóng hoặc quy đổi đơn vị.',
    ],
  },
  {
    id: 'prac-vd-4',
    level: 'van_dung',
    source: 'Bổ sung Vật lí 11 KNTT',
    question:
      'Một sóng âm truyền trong không khí với tốc độ 340 m/s có bước sóng 0,4 m. Khi truyền qua một thanh thép có tốc độ truyền âm là 5100 m/s thì bước sóng của âm trong thanh thép bằng:',
    options: ['6,0 m', '0,027 m', '850 Hz', '12,0 m'],
    correctIndex: 0,
    explanation:
      'Tần số sóng âm trong không khí là f = v₁/λ₁ = 340 / 0,4 = 850 Hz. Khi truyền vào thép, tần số không đổi (850 Hz), nên bước sóng trong thép là λ₂ = v₂/f = 5100 / 850 = 6,0 m.',
    wrongExplanations: [
      'Đúng: f = 340 / 0,4 = 850 Hz ⇒ λ₂ = 5100 / 850 = 6,0 m.',
      'Sai: Bạn đã tính nhầm theo tỉ lệ nghịch v₁/v₂ thay vì tỉ lệ thuận λ₂ = λ₁·(v₂/v₁).',
      'Sai: 850 Hz là giá trị của tần số sóng âm, không phải bước sóng (đơn vị mét).',
      'Sai: Kết quả gấp đôi giá trị thực tế.',
    ],
  },
  {
    id: 'prac-vd-5',
    level: 'van_dung',
    source: 'Bổ sung Vật lí 11 KNTT',
    question:
      'Trên mặt hồ yên lặng, một người làm mặt nước dao động với tần số 2 Hz tạo ra các gợn sóng tròn đồng tâm. Biết khoảng cách giữa 5 đỉnh sóng liên tiếp trên cùng một phương truyền là 2,0 m. Tốc độ truyền sóng trên mặt nước là:',
    options: ['0,8 m/s', '1,0 m/s', '1,25 m/s', '2,5 m/s'],
    correctIndex: 1,
    explanation:
      'Khoảng cách giữa 5 đỉnh sóng liên tiếp gồm 4 khoảng bước sóng: 4λ = 2,0 m ⇒ λ = 0,5 m. Tốc độ truyền sóng v = λ·f = 0,5 × 2 = 1,0 m/s.',
    wrongExplanations: [
      'Sai: Bạn đã chia nhầm 2,0 m cho 5 đỉnh sóng (5λ = 2,0) thay vì 4 khoảng bước sóng (4λ = 2,0).',
      'Đúng: 5 đỉnh liên tiếp có 4 bước sóng ⇒ λ = 2,0/4 = 0,5 m ⇒ v = 0,5 × 2 = 1,0 m/s.',
      'Sai: Phép tính sai khi tìm λ hoặc v = λ/f.',
      'Sai: Đáp án sai do chia cho T chưa chính xác.',
    ],
  },
];
