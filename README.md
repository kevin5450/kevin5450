# 안녕하세요, 봉지훈입니다. <sub>Jihoon Bong</sub>

**Solutions Architect · AWS Infrastructure · AI Agents · Backend**

AWS에 애플리케이션을 배포하고, 문제가 생겼을 때 요청이 어디서 멈췄는지 추적합니다. 실습에서 확인한 동작과 설계 결정을 코드와 다이어그램으로 정리합니다.

<div align="center">

[![About Me](https://img.shields.io/badge/About_Me-26364A?style=for-the-badge&logo=notion&logoColor=white)](https://app.notion.com/p/About-me-43ef2a540e098096a3bac81b2ae0b2f7)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/%EC%A7%80%ED%9B%88-%EB%B4%89-050781348/)
[![Credly](https://img.shields.io/badge/Credly-B44712?style=for-the-badge&logo=credly&logoColor=white)](https://www.credly.com/users/jihoon-bong)
[![Technical Notes](https://img.shields.io/badge/Technical_Notes-0B7269?style=for-the-badge&logo=markdown&logoColor=white)](blog/README.md)

</div>

---

## What I'm building

### Cloud & AI Workflows

| Project | What it shows | Architecture |
| --- | --- | --- |
| [**AWS Architecture Labs**](https://github.com/kevin5450/AWS-SAA) | ECS 태스크가 시작되지 않을 때와 실행 후 요청이 도달하지 않을 때, 각각 어디를 확인할지 정리했습니다. | [배포와 요청 경로](assets/ecs.drawio.svg) |
| [**AI-DLC**](https://github.com/kevin5450/AI-DLC) | Kiro CLI에서 변경 범위에 맞춰 개발 단계를 선택하고, 사람이 결과물을 승인하거나 수정을 요청하는 흐름을 살펴봅니다. | [승인과 재작업](assets/ai-dlc.drawio.svg) |

### Backend & IoT

| Project | What it shows | Architecture |
| --- | --- | --- |
| [**AI DevOps Gateway**](https://github.com/kevin5450/ai-devops-gateway-platform) | 센서 데이터가 순서대로 도착하지 않아도 측정 시각으로 최신값을 찾고, 장비별 온습도 이상을 판단합니다. | [저장과 조회](assets/gateway.drawio.svg) |
| [**CAN Message Validator**](https://github.com/kevin5450/can-message-validator) | CAN 프레임을 네 가지 규칙으로 검증합니다. 일괄 요청에서 한 항목의 파싱이 실패해도 나머지 검사를 계속합니다. | [검증과 예외 처리](assets/can.drawio.svg) |

### Learn with me

지금은 **Python과 AWS 기반 에이전트 개발**을 공부하고 있습니다. 다음 실습은 [AWS Strands Agents 워크숍](https://github.com/aws-samples/sample-strands-agents-hands-on-workshop)의 첫 번째 모듈입니다.

<details>
<summary>Current Focus · 실습에서 확인할 세 가지 질문</summary>

- **Strands Agents · AgentCore** — 도구 설명을 바꾸면 에이전트가 선택하는 도구도 달라질까? 호출 권한은 어디에서 제한할까?
- **Amazon Bedrock** — 같은 요청을 여러 모델에 보낼 때 응답 품질과 비용을 어떻게 비교할까? 팀별 예산은 어떻게 관리할까?
- **Python · AWS 자동화** — 콘솔에서 반복해서 확인하는 리소스 상태를 한 번에 조회하려면 어떻게 해야 할까?

</details>

---

## Latest Technical Notes

<!-- notes:start -->
실습 3편 · 기술 노트 11편

- 2026.09.22 · [Agentic AI 학습 노트](https://github.com/kevin5450/AWS-SAA/blob/main/extras/agentic-ai/README.md)
- 2026.09.22 · [AWS Client VPN 연결 실습](https://github.com/kevin5450/AWS-SAA/blob/main/labs/client-vpn/README.md)
- 2026.09.22 · [ECS로 Cats & Dogs 애플리케이션 배포하기](https://github.com/kevin5450/AWS-SAA/blob/main/labs/ecs-cats-dogs/README.md)
- 2026.09.22 · [VPC에 3계층 네트워크 구성하기](https://github.com/kevin5450/AWS-SAA/blob/main/labs/vpc-3tier/README.md)
- 2026.09.22 · [온프레미스와 AWS 네트워크 연결](https://github.com/kevin5450/AWS-SAA/blob/main/notes/09-hybrid-networking.md)
<!-- notes:end -->

[기술 노트 전체 보기](blog/README.md)

## Stack

![Amazon ECS](https://img.shields.io/badge/Amazon_ECS-25354B?style=flat-square)
![Amazon VPC](https://img.shields.io/badge/Amazon_VPC-6545A4?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-116BB8?style=flat-square&logo=docker&logoColor=white)
![Java](https://img.shields.io/badge/Java_21-B84D22?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-367629?style=flat-square&logo=springboot&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-086547?style=flat-square&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-255DA3?style=flat-square&logo=typescript&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-1B5BA6?style=flat-square&logo=githubactions&logoColor=white)

<!-- credentials:start -->

## AWS Certifications

<p align="center">
  <a href="https://www.credly.com/badges/0a731e0f-f565-422a-b896-d3b10a47ab6e/public_url"><img width="10%" src="assets/dea.png" alt="AWS Certified Data Engineer – Associate"></a>
  <a href="https://www.credly.com/badges/8a581325-065b-46d6-b71f-973e95bf5234/public_url"><img width="10%" src="assets/aip.png" alt="AWS Certified Generative AI Developer - Professional"></a>
  <a href="https://www.credly.com/badges/bdfc52c5-6c6c-401c-971d-26ad5966b2bf/public_url"><img width="10%" src="assets/mla.png" alt="AWS Certified Machine Learning Engineer – Associate"></a>
  <a href="https://www.credly.com/badges/4a1cc8ec-283b-415a-a5dd-19e48a6378ea/public_url"><img width="10%" src="assets/saa.png" alt="AWS Certified Solutions Architect – Associate"></a>
</p>

<details>
<summary>자격증 취득 타임라인 · 4개</summary>

| 취득일 | 자격증 | 등급 |
| --- | --- | --- |
| 2026-12-16 | [Data Engineer](https://www.credly.com/badges/0a731e0f-f565-422a-b896-d3b10a47ab6e/public_url) | Associate |
| 2026-10-30 | [Generative AI Developer](https://www.credly.com/badges/8a581325-065b-46d6-b71f-973e95bf5234/public_url) | Professional |
| 2026-10-21 | [Machine Learning Engineer](https://www.credly.com/badges/bdfc52c5-6c6c-401c-971d-26ad5966b2bf/public_url) | Associate |
| 2026-09-21 | [Solutions Architect](https://www.credly.com/badges/4a1cc8ec-283b-415a-a5dd-19e48a6378ea/public_url) | Associate |

</details>

## AWS Partner & Learning Badges

<p align="center">
  <a href="https://www.credly.com/badges/5247a983-3808-478c-ba40-0958ddd48392/public_url"><img width="8%" src="https://images.credly.com/images/8f006312-3154-45bf-a845-4a043641e83c/blob" alt="AWS Partner: Technical Accredited - Training Badge"></a>
  <a href="https://www.credly.com/badges/cd426a18-25a9-4908-9c3e-df940092aa90/public_url"><img width="8%" src="assets/4dc294f5-c8b8-4ff6-b853-0e6134f5e7ee.png" alt="AWS Partner: Forward Deployed Engineer (FDE) - Advanced"></a>
  <a href="https://www.credly.com/badges/fe69b09d-7968-4526-a72a-81cf99b365b3/public_url"><img width="8%" src="assets/6f40bf38-1725-40d8-99a2-f6bb1bafec0e.png" alt="AWS Agentic AI Demonstrated"></a>
  <a href="https://www.credly.com/badges/506aced8-b971-4e9c-b787-2e73e119ab81/public_url"><img width="8%" src="assets/6c76e6fe-d95c-46b1-a824-1effb29d2ae9.png" alt="AWS Data Streaming Demonstrated"></a>
  <a href="https://www.credly.com/badges/94505be5-bcd3-498f-9ee0-d7cecd6800fe/public_url"><img width="8%" src="assets/d5137ca1-d9a1-4afb-b0da-82711fcb16e9.png" alt="AWS Securing Agent Identities Demonstrated"></a>
  <a href="https://www.credly.com/badges/8370f10c-faca-4909-930a-bbf1e9046cf5/public_url"><img width="8%" src="assets/88bc39e8-87f2-4e4b-8013-624d29e00e78.png" alt="AWS Partner: Agentic AI Technical Learning Plan Assessment - Training Badge"></a>
  <a href="https://www.credly.com/badges/447bb5ad-20da-429c-96ca-9c8f8f23fe38/public_url"><img width="8%" src="assets/1e9b7606-d621-4dc6-b85c-752e9cdc3a28.png" alt="AWS Partner: Forward Deployed Engineer (FDE) - Validated"></a>
  <a href="https://www.credly.com/badges/e50577fe-00e1-4702-bda7-2e91e72db8d9/public_url"><img width="8%" src="assets/0376ad65-85fc-48a3-ac47-f4f74a19c929.png" alt="AWS Databases for Agentic AI Demonstrated"></a>
  <a href="https://www.credly.com/badges/ebbc99b1-b398-40d7-a727-7cfbbacc6d34/public_url"><img width="8%" src="assets/505b2a51-5e9c-4587-a632-cfa238fc0db3.png" alt="AWS Data Lakehouse Demonstrated"></a>
</p>

<details>
<summary>파트너 및 학습 배지 · 9개</summary>

| 취득일 | 공개 배지 |
| --- | --- |
| 2026-12-31 | [AWS Partner: Technical Accredited - Training Badge](https://www.credly.com/badges/5247a983-3808-478c-ba40-0958ddd48392/public_url) |
| 2026-12-21 | [AWS Partner: Forward Deployed Engineer (FDE) - Advanced](https://www.credly.com/badges/cd426a18-25a9-4908-9c3e-df940092aa90/public_url) |
| 2026-12-21 | [AWS Agentic AI Demonstrated](https://www.credly.com/badges/fe69b09d-7968-4526-a72a-81cf99b365b3/public_url) |
| 2026-12-12 | [AWS Data Streaming Demonstrated](https://www.credly.com/badges/506aced8-b971-4e9c-b787-2e73e119ab81/public_url) |
| 2026-12-11 | [AWS Securing Agent Identities Demonstrated](https://www.credly.com/badges/94505be5-bcd3-498f-9ee0-d7cecd6800fe/public_url) |
| 2026-11-26 | [AWS Partner: Agentic AI Technical Learning Plan Assessment - Training Badge](https://www.credly.com/badges/8370f10c-faca-4909-930a-bbf1e9046cf5/public_url) |
| 2026-11-26 | [AWS Partner: Forward Deployed Engineer (FDE) - Validated](https://www.credly.com/badges/447bb5ad-20da-429c-96ca-9c8f8f23fe38/public_url) |
| 2026-11-23 | [AWS Databases for Agentic AI Demonstrated](https://www.credly.com/badges/e50577fe-00e1-4702-bda7-2e91e72db8d9/public_url) |
| 2026-11-07 | [AWS Data Lakehouse Demonstrated](https://www.credly.com/badges/ebbc99b1-b398-40d7-a727-7cfbbacc6d34/public_url) |

</details>

<!-- credentials:end -->

## Architecture & Engineering

프로젝트를 펼치면 요청 흐름과 설계 결정을 볼 수 있습니다. 그림을 내려받아 [draw.io](https://app.diagrams.net/)에서 열면 도형과 연결선을 편집할 수 있습니다.

<details>
<summary>AWS Architecture Labs · ECS 배포와 요청 경로</summary>

![ECR의 이미지로 ECS 태스크를 시작하는 과정과 ALB에서 대상 그룹을 거쳐 컨테이너에 도달하는 요청](assets/ecs.drawio.svg)

태스크가 시작되지 않으면 이미지 URI와 실행 역할을 확인합니다. 실행 중인 태스크에 요청이 도달하지 않으면 대상 그룹의 상태 검사와 ALB에서 태스크로 향하는 보안 그룹 규칙을 확인합니다.

[ECS 실습 문서](https://github.com/kevin5450/AWS-SAA/tree/main/labs/ecs-cats-dogs) · [도식 원본](assets/ecs.drawio.svg)

</details>

<details>
<summary>AI-DLC · 단계 선택과 승인, 재작업</summary>

![초기화에서 운영까지의 단계와 작업 지시, 전문 역할 배정, 산출물 검토, 승인 및 수정 과정](assets/ai-dlc.drawio.svg)

엔진이 다음 작업을 결정하면 Conductor가 직접 수행하거나 전문 에이전트에 위임합니다. 여러 역할이 협업하는 경우 주 담당자가 결과물을 정리합니다. 기본 승인 흐름에서 사용자가 수정을 요청하면 해당 작업을 다시 진행합니다.

구현 단계에서는 작업 단위의 의존 관계와 실행 설정에 따라 병렬 처리 여부가 달라집니다. 그림의 상단은 선택 가능한 작업을, 가운데는 한 단계 안의 반복을 보여줍니다.

[단계 정의](https://github.com/kevin5450/AI-DLC/tree/main/.kiro/aidlc-common/stages) · [구현 프로토콜](https://github.com/kevin5450/AI-DLC/blob/main/.kiro/aidlc-common/protocols/stage-protocol-construction.md) · [도식 원본](assets/ai-dlc.drawio.svg)

</details>

<details>
<summary>AI DevOps Gateway · 센서 저장과 이상 상태 조회</summary>

![세 가지 센서 API, Spring 프로필별 저장소 선택, 최신값의 온습도 평가](assets/gateway.drawio.svg)

최신값은 측정 시각을 기준으로 정합니다. 기본 설정은 장비별 최신값만 메모리에 유지하고, mongo 프로필은 MongoDB에서 측정 시각 내림차순으로 첫 문서를 조회합니다. 이상 상태 요청이 들어올 때 최신값에 임계값 정책을 적용합니다.

[센서 처리 구현](https://github.com/kevin5450/ai-devops-gateway-platform/tree/main/apps/gateway-service/src/main/java/com/aidevops/gateway) · [도식 원본](assets/gateway.drawio.svg)

</details>

<details>
<summary>CAN Message Validator · 단건과 일괄 검증</summary>

![CAN 프레임 파싱, 네 가지 검증 규칙, 단건 HTTP 오류와 일괄 처리의 항목별 오류](assets/can.drawio.svg)

DLC가 8인데 데이터가 7바이트이면 파싱은 성공해도 길이 일치 규칙에서 실패합니다. 반면 DLC를 정수로 읽을 수 없으면 단건 요청은 HTTP 400을 반환합니다. 일괄 요청은 그 항목의 오류를 기록한 뒤 다음 프레임을 검사합니다. 입력 목록 자체가 비어 있으면 요청 전체를 거부합니다.

[검증 서비스](https://github.com/kevin5450/can-message-validator/blob/main/src/main/java/com/example/canvalidator/service/CanVerificationService.java) · [도식 원본](assets/can.drawio.svg)

</details>

## Recent Activity

<details>
<summary>최근 공개 저장소 업데이트</summary>

<!-- activity:start -->
| 최근 푸시 (KST) | 공개 프로젝트 | 주요 언어 |
| --- | --- | --- |
| 2026.10.06 | [AI-DLC](https://github.com/kevin5450/AI-DLC) | TypeScript |
| 2026.09.22 | [AWS-SAA](https://github.com/kevin5450/AWS-SAA) | Docs |
| 2026.06.18 | [flufffymusic](https://github.com/kevin5450/flufffymusic) | JavaScript |
| 2026.06.15 | [FluFFyFlight](https://github.com/kevin5450/FluFFyFlight) | JavaScript |
<!-- activity:end -->

</details>
