import type { EssayQuestion } from './types';

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 'essay-fill-1',
    title: 'Bài 1: Điền khuyết kiến thức trọng tâm sóng cơ',
    type: 'fill_blank',
    topic: 'Sóng dọc – Sóng ngang & Quá trình truyền sóng',
    source: 'Tài liệu ôn lí thuyết – Phần A',
    prompt:
      'Điền các từ khóa vật lí thích hợp vào chỗ trống để hoàn thiện các nhận định sau về sóng cơ học:',
    fillBlanks: [
      {
        key: 'a',
        promptBefore: 'a. Sóng trong đó các phần tử của môi trường dao động theo phương ',
        promptAfter: ' với phương truyền sóng gọi là sóng ngang.',
        acceptedAnswers: ['vuông góc', 'thẳng góc'],
        referenceAnswer: 'vuông góc',
        hint: 'Gợi ý: Sóng trên mặt nước dao động lên xuống còn sóng truyền ngang.',
      },
      {
        key: 'b',
        promptBefore: 'b. Sóng trong đó các phần tử của môi trường dao động theo phương ',
        promptAfter: ' với phương truyền sóng gọi là sóng dọc.',
        acceptedAnswers: ['trùng', 'trùng nhau', 'song song', 'dọc theo'],
        referenceAnswer: 'trùng',
        hint: 'Gợi ý: Mối quan hệ giữa phương dao động và phương truyền sóng của sóng lò xo.',
      },
      {
        key: 'c',
        promptBefore: 'c. Sóng âm khi truyền trong không khí hay trong chất lỏng là ',
        promptAfter: '.',
        acceptedAnswers: ['sóng dọc'],
        referenceAnswer: 'sóng dọc',
        hint: 'Gợi ý: Trong chất khí và chất lỏng chỉ có một loại sóng cơ truyền được.',
      },
      {
        key: 'd',
        promptBefore: 'd. Sóng truyền trên mặt nước là ',
        promptAfter: '.',
        acceptedAnswers: ['sóng ngang'],
        referenceAnswer: 'sóng ngang',
        hint: 'Gợi ý: Bề mặt chất lỏng truyền loại sóng mà phần tử nhấp nhô lên xuống.',
      },
      {
        key: 'e',
        promptBefore: 'e. Quá trình truyền sóng là quá trình ',
        promptAfter: '.',
        acceptedAnswers: [
          'truyền năng lượng',
          'truyền pha dao động',
          'truyền dao động',
          'lan truyền dao động',
          'truyền năng lượng và pha dao động',
        ],
        referenceAnswer: 'truyền năng lượng (hoặc truyền pha dao động)',
        hint: 'Gợi ý: Sóng không truyền vật chất mà truyền ...',
      },
    ],
    referenceAnswer:
      'a) vuông góc; b) trùng; c) sóng dọc; d) sóng ngang; e) truyền năng lượng (hoặc truyền dao động / truyền pha dao động).',
    detailedSteps: [
      'a. Định nghĩa sóng ngang: các phần tử dao động theo phương vuông góc với phương truyền sóng.',
      'b. Định nghĩa sóng dọc: các phần tử dao động theo phương trùng với phương truyền sóng.',
      'c. Sóng âm trong không khí hay chất lỏng là sóng dọc (gồm các lớp nén dãn liên tiếp).',
      'd. Sóng lan truyền trên mặt nước là sóng ngang.',
      'e. Quá trình truyền sóng là quá trình truyền năng lượng (và truyền pha dao động trong môi trường đàn hồi).',
    ],
  },
  {
    id: 'essay-match-2',
    title: 'Bài 2: Nối khái niệm vật lí tương ứng',
    type: 'matching',
    topic: 'Khái niệm cơ bản về sóng và âm thanh',
    source: 'Tài liệu ôn lí thuyết – Phần B',
    prompt: 'Hãy ghép mỗi ý ở Cột A với khái niệm hoặc giá trị tương ứng ở Cột B:',
    matchingPairs: [
      {
        id: '1',
        left: '1. Âm nghe được có tần số nằm trong khoảng từ',
        rightId: 'c',
        rightText: '16 Hz – 20 000 Hz',
      },
      {
        id: '2',
        left: '2. Sóng ánh sáng truyền được trong',
        rightId: 'b',
        rightText: 'chân không.',
      },
      {
        id: '3',
        left: '3. Nguồn sóng là',
        rightId: 'd',
        rightText: 'nguồn năng lượng.',
      },
      {
        id: '4',
        left: '4. Để phân biệt sóng ngang và sóng dọc người ta dựa vào',
        rightId: 'a',
        rightText: 'phương dao động và phương truyền sóng.',
      },
    ],
    referenceAnswer: '1 – c (16 Hz – 20 000 Hz); 2 – b (chân không); 3 – d (nguồn năng lượng); 4 – a (phương dao động và phương truyền sóng).',
    detailedSteps: [
      '1 – c: Tai người nghe được âm thanh có tần số trong khoảng từ 16 Hz đến 20 000 Hz.',
      '2 – b: Sóng ánh sáng (sóng điện từ) truyền được trong chân không, khác với sóng cơ.',
      '3 – d: Nguồn sóng cung cấp dao động ban đầu nên cũng chính là nguồn năng lượng.',
      '4 – a: Dựa vào góc giữa phương dao động của phần tử môi trường và phương truyền sóng để phân biệt sóng ngang (vuông góc) và sóng dọc (trùng).',
    ],
  },
  {
    id: 'essay-concept-diff',
    title: 'Bài 3: Phân biệt sóng dọc và sóng ngang',
    type: 'open_concept',
    topic: 'Phân biệt sóng dọc và sóng ngang',
    prompt:
      'Nêu tiêu chí phân biệt sóng ngang và sóng dọc, chỉ rõ môi trường truyền được của mỗi loại sóng và lấy một ví dụ thực tế cho từng loại.',
    referenceAnswer:
      'Sóng ngang có phương dao động vuông góc với phương truyền sóng, truyền được trong chất rắn và trên bề mặt chất lỏng (ví dụ: sóng trên mặt nước, sóng trên dây đàn). Sóng dọc có phương dao động trùng với phương truyền sóng, truyền được trong cả ba môi trường rắn, lỏng và khí (ví dụ: sóng âm trong không khí, sóng dọc trên lò xo).',
    detailedSteps: [
      '1. Phương dao động: Sóng ngang có phương dao động vuông góc với phương truyền sóng; sóng dọc có phương dao động trùng với phương truyền sóng.',
      '2. Môi trường truyền: Sóng ngang chỉ truyền trong chất rắn và bề mặt chất lỏng; sóng dọc truyền được trong cả chất rắn, chất lỏng và chất khí (cả hai đều không truyền trong chân không).',
      '3. Ví dụ: Sóng ngang – sóng trên mặt nước; Sóng dọc – sóng âm truyền trong không khí hoặc sóng trên lò xo nén dãn.',
    ],
    conceptGroups: [
      { label: 'Sóng ngang vuông góc', keywords: ['vuông góc', 'vuong goc'] },
      { label: 'Sóng dọc trùng phương', keywords: ['trùng', 'trung', 'song song'] },
      { label: 'Môi trường sóng ngang', keywords: ['rắn', 'mặt chất lỏng', 'mặt nước', 'ran'] },
      { label: 'Môi trường sóng dọc', keywords: ['rắn, lỏng, khí', 'lỏng', 'khí', 'long', 'khi'] },
    ],
  },
  {
    id: 'essay-concept-energy',
    title: 'Bài 4: Giải thích quá trình truyền sóng và truyền năng lượng',
    type: 'open_concept',
    topic: 'Quá trình truyền năng lượng của sóng cơ',
    prompt:
      'Khi một chiếc phao nhỏ nổi trên mặt hồ và có sóng nước truyền qua, giải thích vì sao chiếc phao chỉ nhấp nhô lên xuống tại chỗ mà không trôi dạt theo phương truyền sóng? Điều đó chứng tỏ quá trình truyền sóng thực chất truyền cái gì?',
    referenceAnswer:
      'Khi sóng truyền qua, các phần tử nước tại chỗ nhận năng lượng từ nguồn sóng rồi truyền tiếp cho các phần tử lân cận nhưng bản thân các phần tử nước chỉ dao động lên xuống quanh vị trí cân bằng chứ không chuyển động tịnh tiến theo sóng. Do đó chiếc phao chỉ nhấp nhô tại chỗ. Điều này chứng tỏ quá trình truyền sóng là quá trình truyền năng lượng và truyền pha (trạng thái) dao động, không truyền các phần tử vật chất.',
    detailedSteps: [
      '1. Các phần tử nước liên kết đàn hồi với nhau nên dao động được truyền từ phần tử này sang phần tử kế tiếp.',
      '2. Bản thân mỗi phần tử nước (và chiếc phao) chỉ dao động quanh vị trí cân bằng cố định, không di chuyển đi xa theo sóng.',
      '3. Quá trình truyền sóng là quá trình truyền năng lượng và truyền pha dao động, không truyền vật chất.',
    ],
    conceptGroups: [
      { label: 'Dao động quanh vị trí cân bằng', keywords: ['tại chỗ', 'vị trí cân bằng', 'quanh vị trí', 'nhấp nhô'] },
      { label: 'Không truyền vật chất', keywords: ['không truyền', 'không di chuyển', 'không trôi', 'vật chất'] },
      { label: 'Truyền năng lượng / pha dao động', keywords: ['năng lượng', 'pha dao động', 'dao động'] },
    ],
  },
  {
    id: 'essay-sgk-1',
    title: 'Bài 5: Đọc đồ thị dao động kí (Hình 9.4)',
    type: 'open_concept',
    topic: 'Bước sóng, chu kì và tần số qua dao động kí',
    source: 'SGK Vật lí 11 KNTT – Bài 1 Tự luận',
    diagramId: 'oscilloscope_9_4',
    prompt:
      'Quan sát Hình 9.4 (SGK Vật lí 11 KNTT) mô tả biên độ và tần số của âm qua dao động kí để trả lời: (1) Ở hình 9.4a loa phát ra âm có chu kì bằng bao nhiêu? So với hình 9.4a: (2) Hình nào có biên độ âm lớn hơn nhưng tần số không đổi? (3) Hình nào tần số âm giảm nhưng không giảm biên độ? (4) Hình nào biên độ âm giảm nhưng không giảm tần số?',
    referenceAnswer:
      '(1) Ở hình 9.4a có 5 chu kì dao động trong khoảng thời gian 0,010 s nên chu kì T = 0,010 / 5 = 0,002 s (2 ms). (2) Hình 9.4b: biên độ lớn hơn, tần số không đổi (vẫn 5 chu kì). (3) Hình 9.4c: tần số giảm (còn 2,5 chu kì), biên độ giữ nguyên. (4) Hình 9.4e: biên độ âm giảm, tần số không đổi (vẫn 5 chu kì).',
    detailedSteps: [
      '• Hình 9.4a: Từ t = 0,0 s đến t = 0,010 s có đúng 5 dao động toàn phần ⇒ T = 0,010 / 5 = 0,002 s = 2 ms (tần số f = 500 Hz).',
      '• Hình 9.4b: Số chu kì trong 0,010 s vẫn là 5 (tần số không đổi), nhưng đỉnh sóng cao hơn hẳn hình 9.4a ⇒ biên độ âm lớn hơn.',
      '• Hình 9.4c: Trong 0,010 s chỉ có 2,5 chu kì (ít hơn 5 chu kì ⇒ tần số giảm một nửa còn 250 Hz), độ cao đỉnh sóng bằng hình 9.4a ⇒ không giảm biên độ.',
      '• Hình 9.4e: Trong 0,010 s vẫn có 5 chu kì (tần số không giảm), độ cao đỉnh sóng thấp hơn rõ rệt ⇒ biên độ âm giảm.',
    ],
    conceptGroups: [
      { label: 'Chu kì 0,002 s (hoặc 2 ms)', keywords: ['0,002', '0.002', '2 ms', '2ms'] },
      { label: 'Hình b (biên độ lớn hơn)', keywords: ['9.4b', 'hình b', 'b'] },
      { label: 'Hình c (tần số giảm)', keywords: ['9.4c', 'hình c', 'c'] },
      { label: 'Hình e (biên độ giảm)', keywords: ['9.4e', 'hình e', 'e'] },
    ],
  },
  {
    id: 'essay-sgk-2',
    title: 'Bài 6: Xác định sóng truyền trên lò xo (Hình 9.2)',
    type: 'open_concept',
    topic: 'Sóng dọc trên lò xo và bước sóng',
    source: 'SGK Vật lí 11 KNTT – Bài 2 Tự luận',
    diagramId: 'spring_longitudinal',
    prompt:
      'Quan sát Hình 9.2 mô tả sóng dọc truyền trên lò xo:\na) Sóng đã truyền được bao nhiêu bước sóng?\nb) Trong các điểm X, Y, Z, điểm nào là điểm chưa dao động?',
    referenceAnswer:
      'a) Sóng đã truyền được 2 bước sóng (tính từ vùng nén đầu tiên gần nguồn qua Z, Y đến hết vùng nén thứ 3 trước đoạn sóng chưa truyền đến).\nb) Điểm X nằm trong vùng "Sóng chưa truyền đến" nên X là điểm chưa dao động.',
    detailedSteps: [
      'a) Trên hình, khoảng cách giữa hai tâm vùng nén liên tiếp (hoặc hai tâm vùng dãn liên tiếp) là 1 bước sóng λ. Vùng sóng đã truyền qua gồm 3 vùng nén và 2 vùng dãn xen kẽ ⇒ tổng độ dài tương ứng 2 bước sóng (2λ).',
      'b) Điểm Z nằm ở vùng dãn (đang dao động), điểm Y nằm ở vùng nén (đang dao động), còn điểm X nằm trong vùng lò xo đều đặn "Sóng chưa truyền đến" nên X chưa dao động.',
    ],
    conceptGroups: [
      { label: '2 bước sóng', keywords: ['2 bước sóng', '2 buoc song', '2λ', '2 lambda', 'hai bước sóng'] },
      { label: 'Điểm X chưa dao động', keywords: ['x'] },
    ],
  },
  {
    id: 'essay-calc-3',
    title: 'Bài 7: Tính bước sóng ngắn nhất của âm nghe được',
    type: 'calculation',
    topic: 'Bước sóng và tốc độ truyền âm',
    source: 'SGK KNTT – Bài 3 Tự luận',
    prompt:
      'Dải tần số mà một học sinh có thể nghe thấy từ 30 Hz đến 16 000 Hz. Tốc độ truyền âm trong không khí là 330 m/s. Tính bước sóng ngắn nhất của âm thanh trong không khí mà bạn học sinh đó nghe được (nhập giá trị kèm đơn vị m hoặc cm).',
    referenceAnswer: 'λ_min = 0,020625 m (khoảng 0,021 m hay 2,06 cm).',
    detailedSteps: [
      'Bước 1: Áp dụng công thức liên hệ giữa bước sóng, tốc độ truyền sóng và tần số: λ = v / f.',
      'Bước 2: Vì v = 330 m/s không đổi, bước sóng ngắn nhất λ_min tương ứng với tần số lớn nhất f_max = 16 000 Hz.',
      'Bước 3: Thay số: λ_min = 330 / 16 000 = 0,020625 m ≈ 0,021 m (hay 2,06 cm).',
    ],
    expectedNumbers: [
      {
        label: 'Bước sóng ngắn nhất',
        value: 0.020625,
        unit: 'm',
        altValue: 2.0625,
        altUnit: 'cm',
        tolerancePercent: 4,
      },
    ],
  },
  {
    id: 'essay-sbt-4',
    title: 'Bài 8: Cách đo bước sóng dọc & So sánh với sóng âm',
    type: 'open_concept',
    topic: 'Xác định bước sóng dọc và sóng âm',
    source: 'SBT KNTT – Bài 4 Tự luận',
    diagramId: 'spring_zoom_wavelength',
    prompt:
      'Hình vẽ mô tả một phần của sóng dọc truyền trên một sợi dây lò xo. Hãy nêu cách xác định bước sóng của sóng này và chỉ ra điểm tương đồng của nó với sóng âm truyền trong không khí.',
    referenceAnswer:
      'Cách xác định bước sóng: Đo khoảng cách giữa hai tâm vùng nén liên tiếp (hoặc hai tâm vùng dãn liên tiếp) trên lò xo; để chính xác hơn có thể đo khoảng cách giữa n vùng nén liên tiếp rồi chia cho (n − 1). Điểm tương đồng với sóng âm trong không khí: Cả hai đều là sóng dọc (phương dao động trùng với phương truyền sóng) và truyền đi bằng cách tạo ra các vùng nén và vùng dãn xen kẽ nhau.',
    detailedSteps: [
      '1. Xác định bước sóng trên lò xo: Hai vòng lò xo ở tâm của hai vùng nén liên tiếp (hoặc hai vùng dãn liên tiếp) dao động cùng pha và gần nhau nhất, nên khoảng cách giữa chúng đúng bằng 1 bước sóng λ.',
      '2. Điểm tương đồng với sóng âm trong không khí: Đều là sóng dọc (các phần tử môi trường dao động dọc theo phương truyền sóng) và lan truyền thông qua các vùng nén – vùng dãn liên tiếp.',
    ],
    conceptGroups: [
      { label: 'Khoảng cách giữa hai vùng nén/dãn liên tiếp', keywords: ['nén', 'dãn', 'liên tiếp', 'vùng nén'] },
      { label: 'Đều là sóng dọc', keywords: ['sóng dọc', 'trùng'] },
      { label: 'Cấu trúc nén và dãn xen kẽ', keywords: ['nén', 'dãn', 'không khí'] },
    ],
  },
  {
    id: 'essay-calc-5',
    title: 'Bài 9: Khoảng cách xa nhất – gần nhất trong sóng ngang',
    type: 'calculation',
    topic: 'Khoảng cách giữa hai phần tử môi trường (Sóng ngang)',
    source: 'SBT KNTT – Bài 5 Tự luận',
    prompt:
      'P và Q là hai điểm trên mặt nước cách nhau một khoảng 20 cm. Tại một điểm O trên đường thẳng PQ và nằm ngoài đoạn PQ, người ta đặt nguồn dao động điều hòa theo phương vuông góc với mặt nước với phương trình u = 5cos(ωt) (cm), tạo ra sóng trên mặt nước với bước sóng λ = 15 cm. Khoảng cách xa nhất và gần nhất giữa hai phần tử môi trường tại P và Q khi có sóng truyền qua là bao nhiêu?',
    referenceAnswer:
      'Khoảng cách gần nhất D_min = 20 cm; Khoảng cách xa nhất D_max = 5√19 cm ≈ 21,79 cm.',
    detailedSteps: [
      'Bước 1: Sóng trên mặt nước là sóng ngang, nên P và Q dao động theo phương thẳng đứng (vuông góc với đường PQ nằm ngang có d = 20 cm).',
      'Bước 2: Độ lệch pha giữa hai điểm P và Q: Δφ = 2π·d / λ = 2π·20 / 15 = 8π/3 rad (tức lệch pha 2π/3).',
      'Bước 3: Biên độ hiệu li độ theo phương thẳng đứng Δu = u_P − u_Q: Δu_max = 2A·sin(Δφ/2) = 2·5·sin(π/3) = 5√3 cm.',
      'Bước 4: Khoảng cách tức thời giữa P và Q là D = √(d² + Δu²).',
      '• Khi Δu = 0 (hai phần tử có cùng li độ): D_min = d = 20 cm.',
      '• Khi |Δu| = Δu_max = 5√3 cm: D_max = √(20² + (5√3)²) = √(400 + 75) = √475 = 5√19 cm ≈ 21,79 cm.',
    ],
    expectedNumbers: [
      { label: 'Khoảng cách gần nhất D_min', value: 20, unit: 'cm', tolerancePercent: 1 },
      { label: 'Khoảng cách xa nhất D_max', value: 21.79, unit: 'cm', tolerancePercent: 2 },
    ],
  },
  {
    id: 'essay-calc-6',
    title: 'Bài 10: Khoảng cách xa nhất – gần nhất trong sóng dọc',
    type: 'calculation',
    topic: 'Khoảng cách giữa hai phần tử môi trường (Sóng dọc)',
    source: 'SBT KNTT – Bài 6 Tự luận',
    prompt:
      'Một sóng dọc truyền trong môi trường với bước sóng 15 cm, biên độ không đổi A = 5√3 cm. Gọi P và Q là hai điểm cùng nằm trên một phương truyền sóng. Khi chưa có sóng truyền đến, hai điểm P và Q nằm cách nguồn các khoảng lần lượt là 20 cm và 30 cm. Khoảng cách xa nhất và gần nhất giữa hai phần tử môi trường tại P và Q khi có sóng truyền qua là bao nhiêu?',
    referenceAnswer:
      'Khoảng cách xa nhất D_max = 25 cm; Khoảng cách gần nhất D_min = 0 cm.',
    detailedSteps: [
      'Bước 1: Khoảng cách vị trí cân bằng của P và Q: d = 30 − 20 = 10 cm.',
      'Bước 2: Độ lệch pha giữa P và Q: Δφ = 2π·d / λ = 2π·10 / 15 = 4π/3 rad (lệch pha tương đương 2π/3).',
      'Bước 3: Vì đây là sóng dọc, P và Q dao động dọc theo đường thẳng PQ. Hiệu li độ Δu = u_Q − u_P dao động điều hòa với biên độ: Δu_max = 2A·sin(Δφ/2) = 2·(5√3)·sin(π/3) = 2·5√3·(√3/2) = 15 cm.',
      'Bước 4: Khoảng cách tức thời giữa P và Q là D = |d + Δu| = |10 + Δu| với Δu ∈ [−15; 15] cm.',
      '• Khoảng cách xa nhất: D_max = 10 + 15 = 25 cm (khi Δu = +15 cm).',
      '• Khoảng cách gần nhất: Vì Δu_max = 15 cm > d = 10 cm nên tồn tại thời điểm Δu = −10 cm, khi đó D_min = |10 + (−10)| = 0 cm.',
    ],
    expectedNumbers: [
      { label: 'Khoảng cách xa nhất D_max', value: 25, unit: 'cm', tolerancePercent: 1 },
      { label: 'Khoảng cách gần nhất D_min', value: 0, unit: 'cm', tolerancePercent: 1 },
    ],
  },
];
