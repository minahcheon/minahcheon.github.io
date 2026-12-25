// 주요 과제 카드(/resume)와 상세 페이지(/projects/[slug])의 원본. 경력기술서(2026.12.26) 기준.
export interface Project {
  slug: string;
  title: string;
  org: string;
  period: string;
  icon: string;
  summary: string;
  facts: [string, string][];
  sections: { title: string; items: string[] }[];
  results: string[];
  links?: { text: string; href: string }[];
  image?: 'patents' | 'ner' | 'report';
}

export const projects: Project[] = [
  // 보안유지서약 대상 과제: 개요와 일반적인 흐름만. 내용을 더 적지 말 것.
  {
    slug: 'agent-report-generation',
    title: 'AI Agent workflow 기반 보고서 생성',
    org: '한국연구재단 · 주식회사 메타인텔리전스',
    period: '2024.07 — 2024.12 / 2025.06 — 2026.02',
    icon: 'tabler:file-check',
    summary: 'AI Agent workflow를 구성해 분석 보고서를 생성.',
    facts: [],
    sections: [
      {
        title: '개요',
        items: [
          '자료를 모으고, AI Agent가 분석하고, 결과를 확인해 보고서로 정리하는 흐름',
          '상세 내용은 보안유지서약에 따라 비공개',
        ],
      },
    ],
    results: [],
    image: 'report',
  },
  {
    slug: 'tech-scout',
    title: 'tech-scout (개인 프로젝트, 진행 중)',
    org: '1인 개발 · AI 코딩 도구 사용',
    period: '2026.08 — 현재',
    icon: 'tabler:telescope',
    summary: '기술 이름을 넣으면 근거를 모아 평가하고 인용이 붙은 보고서를 쓰는 LangGraph 파이프라인.',
    facts: [
      ['시작한 이유', '호출별 비용과 품질을 기록하며 실험하기 위해'],
      ['사용 기술', 'Python, LangGraph, FastAPI, MCP, Docker, GitHub Actions'],
    ],
    sections: [
      {
        title: '흐름 (LangGraph 노드 14개)',
        items: [
          '범위 분류 → 수집 → 분석 → 평가 → 합의 → 보고서 → 검증 → 마무리',
          '실행 하네스: 재시도, 응답 캐시, 비용 상한, 호출별 토큰·비용·지연 기록, 공급자 전환',
          '근거 검색: 기본 BM25, 설정으로 임베딩 검색(bge-m3)을 켜 RRF로 결합',
        ],
      },
      {
        title: '사례 1. 호출별 비용과 품질을 잴 수 없던 문제',
        items: [
          '모든 LLM 호출을 하나의 실행 경로로 모아 재시도, 캐시, 비용 상한, 호출 기록을 한곳에서 처리',
          '실행마다 호출별 토큰·비용·지연이 파일로 남고, 비용이 상한에 닿으면 다음 호출을 막음',
        ],
      },
      {
        title: '사례 2. 인용 검증이 일부만 되던 문제',
        items: [
          '확인되지 않은 문장은 지우지 않고 "확인되지 않음"으로 표시',
          '검증이 앞 40문장에서 멈추던 결함을 고쳐 모든 인용 문장으로 확대',
        ],
      },
      {
        title: '아직 못 한 것',
        items: [
          '평가셋 라벨 작성 전이라 사람 판정과의 일치도는 아직 없음',
          '점수 상한은 아직 프롬프트에만 있어 코드로 옮길 예정',
        ],
      },
    ],
    results: [],
  },
  {
    slug: 'automated-scoring',
    title: '한국어 서답형 문항 자동채점',
    org: '한국교육과정평가원 · 학생 연구원',
    period: '2014.03 — 2016.11',
    icon: 'tabler:checks',
    summary: '준지도학습 기반 자동채점을 정교화하고 사람 채점과 비교해 검증. 연차 과제 3건.',
    facts: [
      ['담당 역할', '형태소 분석 기반 자동채점 정교화, 사람 채점 대비 성능 검증'],
      ['언어 처리', '문서 정규화 → 형태소 분석·품사 부착 → 부정 표현 인식 → 구 묶음 → 바꿔쓰기 → 의존 구문 분석'],
    ],
    sections: [
      {
        title: '2014. 채점에 시간이 많이 들고 채점자마다 흔들리는 문제',
        items: [
          '사람이 일부를 채점하면 그 결과로 나머지를 채점하는 준지도학습(반자동) 방식을 택함',
          '연구팀 성과: 7,442명, 14개 소문항에서 완전일치도 97.76~99.99%',
        ],
      },
      {
        title: '2015. 단어·구에서 문장 수준으로 넓어진 채점 대상',
        items: [
          '형태소 분석, 유사 답안 군집화, 이상치 검토로 채점 오류를 분석해 시스템 정교화에 참여',
          '2014년 시스템보다 평균 완전일치도 9.4%p, 정확률 8.9%p 향상 확인',
        ],
      },
      {
        title: '2016. 자동 채점 결과를 어디까지 믿을 것인가',
        items: [
          '분류기 3개(Logistic Regression, Nearest Centroid, AdaBoost)가 같은 답을 내고 예측확률이 임계값 이상일 때만 자동 채점',
          '6문항에서 사람 채점과의 상관계수 평균 0.945(채점자 개입), 0.886(미개입)',
        ],
      },
    ],
    results: [
      '제1저자 논문 6편 (2014 ~ 2016)',
      '등록 특허 3건 (공동발명자): 10-1713483, 10-1691327, 10-1680007',
      '연구팀 시스템이 국가수준 학업성취도 평가에 시범 적용',
    ],
    links: [
      { text: '특허', href: '/resume#patents' },
      { text: '논문', href: '/resume#publications' },
    ],
    image: 'patents',
  },
  {
    slug: 'named-entity-recognition',
    title: '한국어·다국어 개체명 인식과 학습 말뭉치 생성',
    org: 'ETRI 위탁과제 (4건) · 학생 연구원',
    period: '2017.04 — 2020.11',
    icon: 'tabler:tags',
    summary: '외부 자원 없이 문자 단위로 학습하는 개체명 인식과, 학습 말뭉치 생성 모델 연구.',
    facts: [['담당 역할', '개체명 인식 모델 연구, 학습 말뭉치 생성 모델 개선']],
    sections: [
      {
        title: '2017. 언어 자원이 부족한 언어의 개체명 인식',
        items: [
          '문자 n-gram 임베딩과 양방향 LSTM-CRF로 문자마다 개체명 태그를 붙임',
          'F1: 한국어 78.54%, 일본어 63.20%, 중국어 26.65%',
        ],
      },
      {
        title: '2018 ~ 2019. 다국어로 넓히기',
        items: [
          '문자 기반 Bi-GRU/CRF에 Multi-Head Attention을 더함',
          'F1: 일본어 89.56%, 한국어 84.84%, 영어 80.83%, 중국어 21.05% (2017년과는 평가 조건이 달라 비교하지 않음)',
        ],
      },
      {
        title: '2019 ~ 2020. 학습 말뭉치가 부족한 문제 (박사 학위논문)',
        items: [
          'GPT-2를 다중 작업으로 고쳐 부분 단어·품사·개체명을 함께 생성',
          '문장 40,000개, 새 개체명 6,130개 생성. 개체명 인식기 3종 평균 F1 74.02% → 75.57%',
        ],
      },
    ],
    results: ['개체명 인식 주제 제1저자 논문 5편 (학술지 1편, 학술대회 4편)', '공학박사 학위 (2021)'],
    image: 'ner',
  },
];
