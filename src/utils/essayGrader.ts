import type { EssayQuestion } from '../data/types';

export interface EssayGradeResult {
  status: 'correct' | 'partial' | 'incorrect';
  headline: string;
  feedbackItems: string[];
}

export function stripVietnameseTones(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/[.,;:!?()[\]{}"']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function gradeFillBlank(
  question: EssayQuestion,
  userValues: Record<string, string>
): { results: Record<string, boolean>; summary: EssayGradeResult } {
  const blanks = question.fillBlanks ?? [];
  const results: Record<string, boolean> = {};
  let correctCount = 0;

  for (const blank of blanks) {
    const raw = userValues[blank.key] ?? '';
    const norm = normalizeText(raw);
    const normNoTone = stripVietnameseTones(norm);

    const matched = blank.acceptedAnswers.some((ans) => {
      const ansNorm = normalizeText(ans);
      const ansNoTone = stripVietnameseTones(ansNorm);
      return (
        norm === ansNorm ||
        normNoTone === ansNoTone ||
        (norm.length >= 3 && (norm.includes(ansNorm) || normNoTone.includes(ansNoTone)))
      );
    });

    results[blank.key] = matched;
    if (matched) correctCount++;
  }

  if (correctCount === blanks.length) {
    return {
      results,
      summary: {
        status: 'correct',
        headline: `Chính xác! Bạn đã điền đúng cả ${blanks.length}/${blanks.length} chỗ trống.`,
        feedbackItems: ['Tất cả các từ khóa về sóng ngang, sóng dọc và quá trình truyền sóng đều chuẩn xác.'],
      },
    };
  }

  const wrongKeys = blanks.filter((b) => !results[b.key]).map((b) => b.key.toUpperCase());
  return {
    results,
    summary: {
      status: correctCount > 0 ? 'partial' : 'incorrect',
      headline: `Bạn đã điền đúng ${correctCount}/${blanks.length} chỗ trống.`,
      feedbackItems: [
        `Cần xem lại ý: ${wrongKeys.join(', ')}. Hãy đối chiếu với đáp án tham khảo bên dưới.`,
      ],
    },
  };
}

export function gradeMatching(
  question: EssayQuestion,
  userMatches: Record<string, string>
): { results: Record<string, boolean>; summary: EssayGradeResult } {
  const pairs = question.matchingPairs ?? [];
  const results: Record<string, boolean> = {};
  let correctCount = 0;

  for (const pair of pairs) {
    const selected = userMatches[pair.id] ?? '';
    const isRight = selected === pair.rightId;
    results[pair.id] = isRight;
    if (isRight) correctCount++;
  }

  if (correctCount === pairs.length) {
    return {
      results,
      summary: {
        status: 'correct',
        headline: `Chính xác! Bạn đã ghép đúng cả ${pairs.length}/${pairs.length} cặp khái niệm.`,
        feedbackItems: ['Kiến thức về dải tần số âm, sóng ánh sáng, nguồn sóng và tiêu chí phân loại sóng hoàn toàn chính xác.'],
      },
    };
  }

  return {
    results,
    summary: {
      status: correctCount > 0 ? 'partial' : 'incorrect',
      headline: `Bạn đã ghép đúng ${correctCount}/${pairs.length} cặp khái niệm.`,
      feedbackItems: ['Hãy kiểm tra lại những cặp chưa khớp và xem giải thích chi tiết bên dưới.'],
    },
  };
}

interface ParsedNumberWithUnit {
  value: number;
  unit: string;
}

function extractNumbersWithUnits(input: string): ParsedNumberWithUnit[] {
  const cleaned = input
    .replace(/,/g, '.')
    .replace(/×|\*/g, ' * ')
    .replace(/\s+/g, ' ');

  const results: ParsedNumberWithUnit[] = [];

  // Match expressions like 5√19 or 5*sqrt(19) with optional unit
  const sqrtRegex = /(\d+(?:\.\d+)?)\s*(?:\*\s*)?(?:√|sqrt\s*\()\s*(\d+(?:\.\d+)?)\)?\s*(cm|mm|km|m|hz|khz|ms|s)?/gi;
  let match: RegExpExecArray | null;
  while ((match = sqrtRegex.exec(cleaned)) !== null) {
    const coef = parseFloat(match[1]);
    const radicand = parseFloat(match[2]);
    if (Number.isFinite(coef) && Number.isFinite(radicand)) {
      results.push({
        value: coef * Math.sqrt(radicand),
        unit: (match[3] ?? '').toLowerCase(),
      });
    }
  }

  // Match plain √19
  const pureSqrtRegex = /(?:^|[^\d.])(?:√|sqrt\s*\()\s*(\d+(?:\.\d+)?)\)?\s*(cm|mm|km|m|hz|khz|ms|s)?/gi;
  while ((match = pureSqrtRegex.exec(cleaned)) !== null) {
    const radicand = parseFloat(match[1]);
    if (Number.isFinite(radicand)) {
      results.push({
        value: Math.sqrt(radicand),
        unit: (match[2] ?? '').toLowerCase(),
      });
    }
  }

  // Match standard decimal numbers with optional trailing unit
  const numRegex = /(\d+(?:\.\d+)?)\s*(cm|mm|km|m|hz|khz|ms|s)?/gi;
  while ((match = numRegex.exec(cleaned)) !== null) {
    const val = parseFloat(match[1]);
    if (Number.isFinite(val)) {
      results.push({
        value: val,
        unit: (match[2] ?? '').toLowerCase(),
      });
    }
  }

  return results;
}

function isClose(a: number, b: number, tolerancePercent = 3): boolean {
  if (b === 0) return Math.abs(a) < 0.05;
  const rel = (Math.abs(a - b) / Math.abs(b)) * 100;
  return rel <= tolerancePercent;
}

export function gradeTextAnswer(
  question: EssayQuestion,
  userAnswer: string
): EssayGradeResult {
  const trimmed = userAnswer.trim();
  if (!trimmed) {
    return {
      status: 'incorrect',
      headline: 'Bạn chưa nhập câu trả lời.',
      feedbackItems: ['Hãy nhập câu trả lời hoặc phép tính của bạn trước khi kiểm tra.'],
    };
  }

  if (question.type === 'calculation' && question.expectedNumbers?.length) {
    const extracted = extractNumbersWithUnits(trimmed);
    const normText = trimmed.toLowerCase();
    const feedbackItems: string[] = [];
    let matchedValues = 0;
    let unitWarnings = 0;

    for (const target of question.expectedNumbers) {
      const tol = target.tolerancePercent ?? 3;
      const matchPrimary = extracted.find((item) => isClose(item.value, target.value, tol));
      const matchAlt =
        target.altValue !== undefined
          ? extracted.find((item) => isClose(item.value, target.altValue!, tol))
          : undefined;

      const bestMatch = matchPrimary ?? matchAlt;
      const expectedUnit = matchAlt ? (target.altUnit ?? target.unit) : target.unit;

      if (bestMatch) {
        matchedValues++;
        const hasUnitInEntry = bestMatch.unit === expectedUnit.toLowerCase();
        const hasUnitNearby = normText.includes(expectedUnit.toLowerCase());
        if (hasUnitInEntry || hasUnitNearby) {
          feedbackItems.push(
            `${target.label}: Chính xác (${bestMatch.value.toFixed(4).replace(/\.?0+$/, '')} ${expectedUnit}).`
          );
        } else if (bestMatch.unit && bestMatch.unit !== expectedUnit.toLowerCase()) {
          unitWarnings++;
          feedbackItems.push(
            `${target.label}: Giá trị số phù hợp nhưng đơn vị "${bestMatch.unit}" chưa khớp (cần đơn vị "${expectedUnit}").`
          );
        } else {
          unitWarnings++;
          feedbackItems.push(
            `${target.label}: Giá trị số đúng, lưu ý ghi kèm đơn vị "${expectedUnit}".`
          );
        }
      } else {
        feedbackItems.push(
          `${target.label}: Chưa tìm thấy giá trị đúng (đáp án chuẩn khoảng ${target.value} ${target.unit}${
            target.altValue !== undefined ? ` hoặc ${target.altValue} ${target.altUnit}` : ''
          }).`
        );
      }
    }

    const total = question.expectedNumbers.length;
    if (matchedValues === total && unitWarnings === 0) {
      return {
        status: 'correct',
        headline: 'Chính xác! Kết quả tính toán và đơn vị đều đạt yêu cầu.',
        feedbackItems,
      };
    }
    if (matchedValues > 0) {
      return {
        status: 'partial',
        headline:
          matchedValues === total
            ? 'Kết quả số đúng, cần lưu ý thêm về đơn vị!'
            : `Bạn đã tìm đúng ${matchedValues}/${total} đại lượng cần tính.`,
        feedbackItems,
      };
    }
    return {
      status: 'incorrect',
      headline: 'Kết quả chưa chính xác. Hãy xem lại các bước giải chi tiết.',
      feedbackItems,
    };
  }

  // Open concept semantic evaluation
  const groups = question.conceptGroups ?? [];
  const norm = normalizeText(trimmed);
  const normNoTone = stripVietnameseTones(norm);

  let hitCount = 0;
  const feedbackItems: string[] = [];

  for (const group of groups) {
    const matched = group.keywords.some((kw) => {
      const kNorm = normalizeText(kw);
      const kNoTone = stripVietnameseTones(kNorm);
      // Avoid false positives for single-letter answers like 'x', 'b', 'c', 'e'
      if (kNoTone.length === 1) {
        const regex = new RegExp(`(?:^|\\s|hinh|9\\.4|diem)${kNoTone}(?:$|\\s|[.,;:])`, 'i');
        return regex.test(normNoTone);
      }
      return norm.includes(kNorm) || normNoTone.includes(kNoTone);
    });

    if (matched) {
      hitCount++;
      feedbackItems.push(`Đạt ý: ${group.label}.`);
    } else {
      feedbackItems.push(`Cần bổ sung ý: ${group.label}.`);
    }
  }

  if (groups.length === 0) {
    return {
      status: 'partial',
      headline: 'Đã ghi nhận câu trả lời. Hãy đối chiếu với đáp án tham khảo.',
      feedbackItems: ['So sánh các từ khóa vật lí của bạn với lời giải chuẩn bên dưới.'],
    };
  }

  if (hitCount === groups.length) {
    return {
      status: 'correct',
      headline: `Xuất sắc! Câu trả lời đầy đủ cả ${groups.length}/${groups.length} ý trọng tâm vật lí.`,
      feedbackItems,
    };
  }
  if (hitCount >= Math.ceil(groups.length / 2)) {
    return {
      status: 'partial',
      headline: `Gần đúng! Bạn đã nêu được ${hitCount}/${groups.length} ý trọng tâm.`,
      feedbackItems,
    };
  }
  return {
    status: 'incorrect',
    headline: `Câu trả lời mới đạt ${hitCount}/${groups.length} ý trọng tâm. Hãy xem gợi ý đáp án chuẩn.`,
    feedbackItems,
  };
}
