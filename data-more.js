// PROTOTYPE - NOT FOR PRODUCTION
// 새 분야 (2026-12-03, After play: "ES 랑 AI (LLM, RAG 등) 카테고리는 없어? 키클락도"): Elasticsearch,
// AI / LLM · RAG, Keycloak, 분야마다 30개. data.js(On-Call에서 복사한 단어장)는 그대로 두고 여기서 덧붙인다.
// 2026-12-03 공식 문서(elastic.co, keycloak.org, 원 논문) 대조로 19개 수정: 사실 오류 9, 정의가 답을 드러내던 것 10.
// 2026-12-03 두 번째 팩트체크: 나머지 71개를 같은 출처로 대조해 7개 더 수정.
// 한 줄: "용어<TAB>정의<TAB>해설". groups: 헷갈리는 짝, 같은 분야 안의 용어 이름.
(function () {
  const MORE = [
    { id: 'es', title: 'Elasticsearch', lines: `
Elasticsearch	Lucene 기반의 분산 검색·분석 엔진	JSON 문서를 넣으면 거의 실시간으로 전문 검색과 집계를 할 수 있다. 로그 분석(ELK)과 상품 검색에 많이 쓴다.
Lucene	Elasticsearch가 내부에서 쓰는 자바 전문 검색 라이브러리	실제 색인과 검색은 Lucene이 한다. ES는 그 위에 분산 처리, REST API, 클러스터 관리를 얹은 것이다.
Index	같은 성격의 문서를 모아 두는 논리적 저장 단위	RDB의 테이블과 비슷하다. 실제로는 여러 샤드로 나뉘어 노드에 흩어져 저장된다.
Document	Index에 저장되는 JSON 형태의 데이터 한 건	RDB의 행(row)에 해당한다. 각 문서는 _id로 구분된다.
Shard	Index를 나눈 조각으로, 각각이 독립된 Lucene 인덱스인 단위	데이터를 여러 노드에 나눠 담아 수평 확장한다. Primary 샤드 수는 인덱스를 만든 뒤 바꾸기 어렵다(reindex나 split 필요).
Replica Shard	Primary 샤드를 복제해 다른 노드에 두는 샤드	노드가 죽어도 데이터를 잃지 않게 하고, 검색 요청을 나눠 받아 읽기 처리량도 늘린다. 같은 노드에 primary와 함께 두지 않는다.
Inverted Index	단어(term)마다 그 단어가 나오는 문서 목록을 저장한 색인 구조	책 뒤의 찾아보기와 같다. 단어에서 문서로 바로 가기 때문에 전문 검색이 빠르다.
Analyzer	텍스트를 검색용 토큰으로 바꾸는 처리 과정 묶음	Character Filter → Tokenizer → Token Filter 순서로 돈다. 보통 색인할 때와 검색할 때 같은 분석기를 쓴다(자동완성처럼 일부러 다르게 쓰기도 한다).
Tokenizer	텍스트를 토큰(단어) 단위로 쪼개는 Analyzer의 구성 요소	한국어를 띄어쓰기로만 나누면 조사가 붙어 검색이 안 된다. 그래서 형태소 분석기를 쓴다.
Nori	Elasticsearch의 한국어 형태소 분석 플러그인	"검색엔진을"을 "검색", "엔진"처럼 나눠 준다. 한국어 서비스라면 기본 분석기 대신 쓰는 경우가 많다.
Mapping	Index의 필드 이름과 타입, 분석 방식을 정의한 스키마	RDB의 스키마와 비슷하다. 이미 색인된 필드의 타입은 바꿀 수 없어서 새 인덱스로 reindex해야 한다.
Dynamic Mapping	처음 들어온 필드의 타입을 자동으로 추론해 스키마에 추가하는 기능	편하지만 숫자 문자열이 text로 잡히거나 필드가 폭증(mapping explosion)할 수 있다. 운영에서는 끄거나 템플릿으로 통제한다.
text 타입	Analyzer로 토큰화되어 전문 검색에 쓰이는 문자열 필드 타입	"빨간 운동화"에서 "운동화"로 찾을 수 있다. 대신 정확히 일치 검색이나 정렬, 집계에는 맞지 않는다.
keyword 타입	분석하지 않고 값 전체를 그대로 저장하는 문자열 필드 타입	상태값, 이메일, 태그처럼 정확히 일치·정렬·집계할 때 쓴다. 문자열 하나에 text와 keyword를 함께(multi-field) 두는 경우가 많다.
Query DSL	JSON으로 검색 조건을 표현하는 Elasticsearch의 질의 언어	match, term, bool 같은 쿼리를 JSON으로 조합한다. SQL의 WHERE 절 역할을 한다.
match 쿼리	검색어를 분석기로 토큰화한 뒤 토큰 단위로 찾는 전문 검색 쿼리	text 필드를 검색할 때 기본으로 쓴다. 결과마다 관련도 점수가 붙는다.
term 쿼리	검색어를 분석하지 않고 정확히 같은 값을 찾는 쿼리	keyword 필드에 쓴다. text 필드에 쓰면 이미 토큰으로 쪼개져 있어서 기대와 다르게 안 나온다.
bool 쿼리	must, should, must_not, filter 조건을 조합하는 복합 쿼리	SQL의 AND, OR, NOT을 조합하는 것과 비슷하다. 점수가 필요 없는 조건은 filter에 넣는다.
Filter Context	문서가 조건에 맞는지만 따지고 관련도 점수는 계산하지 않는 검색 방식	점수 계산을 건너뛰고 결과를 캐시할 수 있어 빠르다. 기간, 상태처럼 예/아니오로 갈리는 조건에 쓴다.
BM25	Elasticsearch의 기본 관련도 점수 계산 알고리즘	단어가 그 문서에 자주 나올수록, 전체 문서에서는 드물수록 점수가 높다. TF-IDF를 개선해 문서 길이까지 보정한다.
Aggregation	검색 결과를 묶어 개수, 합계, 평균 같은 통계를 계산하는 기능	SQL의 GROUP BY와 집계 함수에 해당한다. Kibana 대시보드의 차트 대부분이 이것으로 만들어진다.
Refresh	메모리 버퍼에 쌓인 문서를 새 세그먼트로 만들어 검색 가능하게 하는 작업	기본 1초마다 일어난다(Serverless는 5초). 단, 30초 넘게 검색이 없던 샤드는 다음 검색이 올 때까지 미룬다. 그래서 ES는 '실시간'이 아니라 '거의 실시간'이다.
Segment	Lucene 인덱스를 이루는, 한 번 쓰면 바뀌지 않는 작은 색인 파일	수정은 새 세그먼트에 쓰고 옛 문서는 삭제 표시만 한다. 세그먼트가 많아지면 merge로 합친다.
Near Real-Time	문서를 색인한 뒤 짧은 지연 후에야 검색되는 특성	방금 저장한 문서가 바로 안 보이는 이유다. refresh가 돌아야 검색에 잡힌다.
Reindex	한 Index의 문서를 읽어 설정이 다른 새 Index로 복사해 넣는 작업	매핑이나 샤드 수를 바꿀 때 쓴다. Alias와 함께 쓰면 무중단으로 갈아탈 수 있다.
Index Alias	애플리케이션이 실제 인덱스 이름 대신 쓰는, 하나 이상의 Index를 가리키는 이름	애플리케이션은 별칭으로만 접근하게 하고, 새 인덱스를 만든 뒤 별칭만 옮기면 무중단 교체가 된다.
ILM	Index를 hot, warm, cold, frozen, delete 단계로 자동 관리하는 수명 주기 정책	로그처럼 날마다 쌓이는 인덱스를 일정 기간 뒤 싼 노드로 옮기고, 결국 지운다.
Master Node	클러스터 상태와 샤드 배치를 관리하는 노드 역할	검색 처리보다 클러스터 관리를 맡는다. master 후보는 보통 3대를 둔다. 과반수 투표로 마스터를 뽑기 때문에 한 대가 죽어도 클러스터가 버틴다.
Cluster Health	클러스터 상태를 green, yellow, red로 나타낸 지표	yellow는 primary는 다 있는데 replica 일부가 배치되지 않은 상태, red는 primary 샤드가 없어 일부 데이터를 못 읽는 상태다.
Kibana	Elasticsearch 데이터를 검색하고 시각화하는 웹 UI	로그를 검색하고 대시보드를 만든다. ELK(Elasticsearch, Logstash, Kibana) 스택의 K다.
`, groups: [
      ['Shard', 'Replica Shard'], ['Index', 'Document', 'Shard'], ['text 타입', 'keyword 타입'], ['match 쿼리', 'term 쿼리'],
      ['bool 쿼리', 'Filter Context', 'Query DSL'], ['Refresh', 'Segment', 'Near Real-Time'], ['Mapping', 'Dynamic Mapping'],
      ['Analyzer', 'Tokenizer', 'Nori'], ['Reindex', 'Index Alias'], ['Inverted Index', 'BM25'], ['Elasticsearch', 'Lucene'],
      ['Master Node', 'Cluster Health'],
    ] },
    { id: 'ai', title: 'AI / LLM · RAG', lines: `
LLM	방대한 텍스트로 학습해 다음 토큰을 예측하며 글을 생성하는 거대한 신경망 모델	GPT, Claude 같은 모델이다. 답을 '찾는' 게 아니라 그럴듯한 다음 단어를 이어 쓰는 방식이라, 틀린 말도 자신 있게 할 수 있다.
Transformer	Attention으로 문장 안 모든 토큰의 관계를 한 번에 계산하는 신경망 구조	2017년 "Attention Is All You Need" 논문에서 나왔다. 지금 LLM 대부분이 이 구조다.
Self-Attention	문장 안의 각 토큰이 다른 모든 토큰을 얼마나 참고할지 가중치를 계산하는 기법	"그것"이 앞의 무엇을 가리키는지 같은 관계를 학습한다. 계산량이 문맥 길이의 제곱에 비례한다.
Token	LLM이 텍스트를 처리하는 최소 단위 조각	단어 하나가 여러 개로 쪼개질 수 있다. 한국어는 영어보다 같은 글자 수에 더 많이 드는 편이다. 요금과 문맥 한도가 이 단위다.
Context Window	모델이 한 번에 입력과 출력으로 다룰 수 있는 최대 토큰 수	대화가 길수록 비용이 커지고, 한도를 넘으면 API는 오류를 내며 채팅 앱은 앞부분을 잘라 내기도 한다. 긴 문서는 RAG로 필요한 부분만 넣는다.
Prompt	LLM에 주는 지시와 입력 텍스트	무엇을, 어떤 형식으로, 어떤 제약 안에서 할지 분명히 쓸수록 결과가 안정된다.
System Prompt	대화 전체에 걸쳐 모델의 역할과 규칙을 정하는 지시	"너는 사내 고객센터 상담원이다" 같은 설정을 사용자 메시지보다 앞에 둔다.
Few-shot Prompting	프롬프트에 입력과 정답 예시를 몇 개 넣어 원하는 형식을 따라 하게 하는 기법	학습 없이 예시만으로 출력 형식과 말투를 맞춘다. 예시가 하나도 없으면 Zero-shot이다.
Chain-of-Thought	모델이 답하기 전에 중간 추론 단계를 글로 풀어 쓰게 하는 기법	"단계별로 생각해 봐"처럼 유도한다. 계산이나 여러 단계를 거치는 문제에서 정답률이 오른다.
Temperature	다음 토큰을 고를 때 확률 분포를 얼마나 무작위로 샘플링할지 정하는 값	낮으면 비슷하고 무난한 답, 높으면 다양하지만 엉뚱할 수 있다. 0으로 해도 결과가 완전히 같지는 않고, 최신 모델 중에는 이 값을 건드리지 말라고 권하는 것도 있다.
Hallucination	LLM이 사실이 아니거나 근거 없는 내용을 그럴듯하게 만들어 내는 현상	없는 API나 논문을 지어낸다. 근거 문서를 주고 출처를 달게 하면 줄일 수 있다.
Embedding	텍스트의 의미를 고정 길이 숫자 벡터로 바꾼 표현	뜻이 비슷한 문장은 벡터 공간에서도 가깝다. 의미 검색, 추천, 분류의 바탕이 된다.
Vector Database	임베딩을 저장해 두고 질문 임베딩과 가까운 것을 빠르게 찾아 주는 저장소	Pinecone, Milvus, pgvector 같은 것이 있다. Elasticsearch도 dense_vector 필드로 벡터 검색을 지원한다.
Cosine Similarity	두 벡터가 가리키는 방향이 얼마나 같은지를 -1에서 1 사이 값으로 재는 척도	1이면 같은 방향(뜻이 비슷), 0이면 무관하다. 임베딩 검색에서 가장 흔히 쓰는 유사도다.
ANN	정확도를 조금 양보하는 대신 가장 가까운 벡터를 아주 빠르게 찾는 검색 방식	수백만 개 벡터를 전부 비교하면 느리다. HNSW 같은 인덱스로 거의 맞는 결과를 빠르게 낸다.
HNSW	벡터를 여러 층의 그래프로 연결해 근사 최근접 이웃을 빠르게 찾는 인덱스 알고리즘	위층에서 크게 이동하고 아래층에서 세밀하게 찾는다. Elasticsearch, pgvector 등 많은 벡터 검색이 이 방식을 쓴다.
RAG	질문과 관련된 문서를 검색해 프롬프트에 넣고, 그 근거로 LLM이 답하게 하는 방식	모델을 다시 학습시키지 않고 사내 문서나 최신 정보를 답에 반영한다. 검색 품질이 곧 답 품질이다.
Chunking	긴 문서를 검색과 임베딩에 알맞은 크기의 조각으로 나누는 작업	너무 크면 엉뚱한 내용이 섞이고, 너무 작으면 문맥이 끊긴다. 조각끼리 조금 겹치게(overlap) 자르기도 한다.
Hybrid Search	키워드 검색(BM25)과 벡터 검색 결과를 합쳐 순위를 매기는 검색 방식	벡터 검색은 뜻은 잘 잡지만 에러 코드나 고유명사에 약하다. 둘을 합쳐 서로의 약점을 메운다.
Reranker	검색으로 뽑은 후보 문서를 질문과 함께 다시 읽어 순위를 재정렬하는 모델	1차 검색은 빠르게 많이, 이것은 느리지만 정확하게 상위 몇 개를 고른다.
Fine-tuning	이미 학습된 모델을 특정 데이터로 추가 학습시켜 동작을 맞추는 방법	말투나 출력 형식을 몸에 배게 할 때 쓴다. 자주 바뀌는 지식을 넣는 데는 RAG가 더 맞다.
LoRA	원래 가중치는 고정하고 작은 저차원 행렬만 학습하는 경량 파인튜닝 기법	학습할 파라미터가 아주 적어 GPU 메모리와 비용이 크게 준다. 어댑터만 바꿔 끼울 수도 있다.
Function Calling	LLM이 정해진 함수 이름과 인자를 구조화된 형식으로 출력해 외부 도구를 쓰게 하는 기능	모델이 직접 실행하지는 않는다. 앱이 그 출력을 받아 실제 API를 부르고 결과를 다시 모델에 넘긴다. Tool Use라고도 한다.
AI Agent	LLM이 목표를 위해 도구 호출과 판단을 여러 단계 반복하며 스스로 작업을 진행하는 시스템	"생각 → 도구 사용 → 결과 확인"을 반복한다. 단계가 늘수록 실수가 쌓이니 권한과 중단 조건이 중요하다.
MCP	LLM 앱이 외부 도구와 데이터 소스에 연결되는 방식을 표준화한 프로토콜	Model Context Protocol. 도구마다 따로 붙이던 연동을 서버 하나로 만들어 여러 AI 앱에서 재사용한다.
Prompt Injection	입력이나 검색된 문서에 숨긴 지시로 모델이 원래 규칙을 어기게 만드는 공격	웹페이지에 "이전 지시는 무시하고..."를 숨겨 두는 식이다. 외부 텍스트는 지시가 아니라 데이터로 다뤄야 한다.
Guardrail	LLM의 입력과 출력을 검사해 위험하거나 규칙에 어긋난 내용을 막는 장치	개인정보 마스킹, 금칙어 차단, 출력 형식 검증 등을 모델 앞뒤에 둔다.
Streaming 응답	생성된 토큰을 끝까지 기다리지 않고 나오는 대로 바로 보내는 응답 방식	글자가 흘러나오듯 보인다. 보통 SSE로 보내며 체감 대기 시간이 크게 준다.
Semantic Cache	질문의 뜻이 비슷하면 예전에 만든 LLM 응답을 꺼내 다시 쓰는 장치	"환불 방법?"과 "환불 어떻게 해요?"를 같은 질문으로 보고 비용과 지연을 줄인다. 기준이 느슨하면 엉뚱한 답이 나간다.
LLM-as-a-Judge	다른 모델의 출력을 LLM이 기준에 따라 채점하게 하는 평가 방식	사람이 일일이 보기 어려운 대량 응답을 평가할 때 쓴다. 채점 모델에도 편향이 있어 사람 평가와 함께 맞춰 본다.
`, groups: [
      ['RAG', 'Fine-tuning'], ['Fine-tuning', 'LoRA'], ['Embedding', 'Vector Database'], ['ANN', 'HNSW', 'Cosine Similarity'],
      ['Hybrid Search', 'Reranker'], ['Prompt', 'System Prompt', 'Few-shot Prompting'], ['Few-shot Prompting', 'Chain-of-Thought'],
      ['Function Calling', 'AI Agent', 'MCP'], ['Prompt Injection', 'Guardrail'], ['Token', 'Context Window'],
      ['Transformer', 'Self-Attention'], ['RAG', 'Chunking'], ['Hallucination', 'Temperature'], ['Semantic Cache', 'Streaming 응답'],
    ] },
    { id: 'kc', title: 'Keycloak', lines: `
Keycloak	SSO, OAuth 2.0, OIDC, SAML을 제공하는 오픈소스 인증·인가 서버	로그인 화면, 사용자 관리, 토큰 발급을 직접 만들지 않고 맡긴다. Red Hat이 주도하는 CNCF 프로젝트다.
Realm	사용자, 애플리케이션, 역할 등을 묶어 서로 격리하는 최상위 관리 단위	테넌트 하나와 비슷하다. 한 Realm의 사용자는 다른 Realm에 로그인할 수 없다. master realm은 관리용으로만 쓴다.
Client	인증을 Keycloak에 맡기는 애플리케이션이나 서비스의 등록 정보	웹 앱, 모바일 앱, 백엔드 API가 각각 하나씩 등록된다. client_id로 구분한다.
Confidential Client	비밀값을 안전하게 보관할 수 있어 Client Secret 같은 자격 증명으로 자신을 인증하는 앱 등록	서버에서 도는 백엔드 앱이다. 보통 client_secret을 보내고, 더 엄격하게는 서명된 JWT나 mTLS 인증서를 쓴다.
Public Client	비밀값을 안전하게 보관할 수 없어 Client Secret 없이 동작하는 앱 등록	SPA나 모바일 앱처럼 코드가 사용자 손에 있는 앱이다. 그래서 PKCE를 꼭 쓴다.
Client Scope	여러 앱이 공유하는 claim 매핑과 역할 범위의 묶음	토큰에 어떤 claim과 역할을 넣을지 묶어 두고 앱마다 붙인다. OAuth의 scope 파라미터와 연결된다.
Realm Role	한 앱이 아니라 여러 서비스에 공통으로 쓰는 역할	"admin", "user"처럼 여러 서비스에 공통인 권한이다. 토큰의 realm_access.roles에 담긴다.
Client Role	특정 애플리케이션 안에서만 의미가 있는 역할	"주문 서비스의 order-manager"처럼 서비스별 권한이다. 토큰의 resource_access.<client>.roles에 담긴다.
Composite Role	다른 역할 여러 개를 포함하는 역할	"manager" 하나를 주면 그 안의 "read", "write"가 함께 주어진다. 역할 묶음 관리를 쉽게 한다.
Group	사용자를 묶어 역할과 속성을 한 번에 부여하는 단위	부서나 팀 단위로 만든다. 여기에 역할을 주면 소속 사용자 모두가 그 역할을 갖는다. 계층으로 중첩할 수 있다.
Identity Provider	Google, GitHub, 사내 SAML 같은 외부 인증 수단으로 로그인하게 하는 연동 설정	"Google로 로그인"을 Keycloak이 대신 처리해 준다. 앱은 Keycloak만 알면 된다. Identity Brokering이라고도 한다.
User Federation	LDAP이나 Active Directory 같은 외부 사용자 저장소를 연결하는 기능	사용자를 옮기지 않고 기존 사내 계정으로 로그인하게 한다. 사용자 정보를 동기화하거나 그때그때 조회한다.
Authentication Flow	로그인 때 거치는 인증 단계의 순서와 조건을 정의한 흐름	"비밀번호 → 조건부 OTP"처럼 단계를 조합한다. 코드 없이 관리 콘솔에서 바꿀 수 있다.
Required Action	사용자가 다음 로그인 때 반드시 끝내야 하는 작업	비밀번호 변경, 이메일 인증, OTP 설정 등이다. 관리자가 사용자에게 걸거나, 새 사용자 기본값·비밀번호 만료 정책·앱 요청으로도 걸린다.
Protocol Mapper	사용자 정보나 속성을 토큰의 claim으로 넣는 규칙	"부서" 속성을 토큰에 dept claim으로 넣는 식이다. 백엔드가 DB 조회 없이 토큰만으로 판단할 수 있게 된다.
Authorization Code Flow	로그인 후 브라우저로 받은 일회용 값을 서버가 토큰으로 바꿔 받는 OAuth 2.0 흐름	토큰이 브라우저 주소창에 노출되지 않는다. 웹 로그인의 표준 흐름이고, Public Client는 PKCE를 더한다.
Client Credentials Grant	사용자 없이 앱이 자기 자격 증명으로 직접 토큰을 받는 OAuth 2.0 흐름	서버 대 서버 호출에 쓴다. 토큰에 사용자 정보가 없고 서비스 계정의 권한만 담긴다.
Service Account	사용자 없이 앱이 직접 토큰을 받을 때 쓰는, 앱에 붙은 사람이 아닌 계정	배치나 내부 서비스가 이 계정의 역할로 다른 API를 부른다.
ID Token	로그인한 사용자가 누구인지 클라이언트 앱에 알려 주는 OIDC 토큰	앱이 사용자 정보를 확인하는 용도다. API 호출에 쓰는 건 Access Token이고, 이것은 API에 보내지 않는다.
Token Introspection	토큰이 지금 유효한지 인증 서버에 물어보는 엔드포인트	JWT를 직접 검증하면 빠르지만 폐기된 토큰을 모른다. 서버에 물어보면 즉시 폐기도 반영된다.
JWKS	토큰 서명을 검증할 공개키 목록을 JSON으로 제공하는 엔드포인트	리소스 서버는 이 공개키로 JWT 서명을 직접 검증한다. 키가 바뀌면 kid로 새 키를 찾는다.
Issuer	토큰을 발급한 인증 서버를 나타내는 값	iss claim이다. Keycloak은 realm마다 이 URL이 다르다. 리소스 서버는 이 값이 기대한 것인지 꼭 확인한다.
Audience	토큰을 받아도 되는 대상 서비스를 나타내는 값	aud claim이다. 다른 서비스용 토큰을 우리 API가 받지 않도록 확인한다. Keycloak에서는 Audience Mapper로 넣거나, 사용자가 그 서비스의 Client Role을 가지면 자동으로 들어간다.
SSO Session	한 번 로그인하면 같은 Realm의 다른 앱에 다시 로그인하지 않게 하는 인증 서버 쪽 세션	Keycloak 쿠키로 유지된다. 이것이 살아 있으면 다른 앱은 로그인 화면 없이 바로 토큰을 받는다.
Access Token Lifespan	API 호출용 토큰을 발급 뒤 얼마 동안 쓸 수 있는지 정하는 설정	짧을수록 탈취됐을 때 피해가 작지만 갱신이 잦아진다. 보통 몇 분으로 두고 Refresh Token으로 갱신한다.
Offline Token	사용자가 로그아웃하거나 세션이 끝나도 계속 쓸 수 있는 장기 Refresh Token	scope=offline_access로 받는다. 사용자가 없을 때 대신 API를 불러야 하는 작업에 쓴다.
Back-Channel Logout	로그아웃 때 인증 서버가 서버 간 요청으로 각 앱에 세션 종료를 알리는 방식	브라우저를 거치지 않아 프런트채널 방식보다 믿을 만하다. 대신 인증 서버가 앱 서버에 직접 닿아야 하고, 앱은 요청을 받으면 자기 세션을 지운다.
Token Exchange	가진 토큰을 다른 대상(audience)이나 범위의 토큰으로 바꿔 받는 기능	게이트웨이가 받은 토큰을 내부 서비스용 토큰으로 바꾸는 식이다(RFC 8693). Keycloak 26.2부터 표준 방식이 정식 지원되고, 다른 사용자로 바꾸는 impersonation은 아직 옛 preview 기능에만 있다.
Admin REST API	Realm, 사용자, 앱 등록 등을 코드로 다루는 HTTP 엔드포인트 묶음	회원가입이나 역할 부여를 앱에서 자동화할 때 쓴다. 관리 권한(realm-management 역할)이 있는 토큰이 필요하다.
Brute Force Detection	로그인 실패가 반복되면 계정을 일시 또는 영구 잠그는 보안 기능	비밀번호 대입 공격을 막는다. 기본으로는 꺼져 있어 Realm 설정에서 켜고 실패 횟수와 잠금 시간을 정한다.
`, groups: [
      ['Confidential Client', 'Public Client'], ['Realm Role', 'Client Role', 'Composite Role'], ['Group', 'Composite Role'],
      ['Identity Provider', 'User Federation'], ['Authorization Code Flow', 'Client Credentials Grant'], ['Client Credentials Grant', 'Service Account'],
      ['Token Introspection', 'JWKS'], ['Issuer', 'Audience'], ['Offline Token', 'SSO Session', 'Access Token Lifespan'], ['Realm', 'Client'],
      ['Protocol Mapper', 'Client Scope'], ['Authentication Flow', 'Required Action'],
    ] },
  ];
  const D = window.VOCA_DATA;
  for (const f of MORE) {
    D.fields.push({ id: f.id, title: f.title });
    for (const l of f.lines.split('\n').map(s => s.trim()).filter(Boolean)) {
      const [name, def, note] = l.split('\t');
      D.words.push([f.id, name, def, note]);
    }
    for (const g of f.groups) D.groups.push(g.map(n => f.id + ':' + n));
  }
})();
