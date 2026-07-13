import openai
from openai import OpenAI 
import os
from dotenv import load_dotenv
from rest_framework import viewsets
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from .models import StudyPlan
from .serializers import StudyPlanSerializer, RegisterSerializer
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import AuthenticationFailed
from django.contrib.auth.models import User
from django.contrib.auth import get_user_model
from rest_framework import generics
from django.conf import settings
import json

User = get_user_model() # 커스텀 User 모델 가져오기
load_dotenv()
openai_api_key = os.environ.get("OPENAI_API_KEY")
# plans/views.py 수정
client = OpenAI(api_key=openai_api_key)

class RegisterView(generics.CreateAPIView):
    permission_classes = [AllowAny]
    def get_queryset(self):
        return User.objects.all()
    serializer_class = RegisterSerializer

class MyProfileView(APIView):
    permission_classes = [AllowAny] # 이제 다시 인증된 사람만!

    def get(self, request):
        # 이제 request.user가 누구인지 알 수 있습니다.
        return Response({
            "message": "로그인 성공!",
            "student_id": request.user.student_id
        })
class StudyPlanViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    queryset = StudyPlan.objects.all()
    serializer_class = StudyPlanSerializer
    def get_queryset(self):
            # 핵심: 로그인한 사용자의 user_id와 일치하는 플랜만 가져옴
            return StudyPlan.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
            # 핵심: 새로 생성할 때 자동으로 현재 유저를 입력함
            serializer.save(user=self.request.user)
            
    @action(detail=False, methods=['post'])
    def generate_ai_plan(self, request):
        data = request.data
        current_plans = data.get('current_plans', [])
        free_time = data.get('free_time', '')
        mock_scores = data.get('mock_scores', '')   
        plan_summary = "\n".join([
            f"- {p['day_of_week']} ({p['start_time']}~{p['end_time']}) : {p['task_content']} " 
            for p in current_plans
        ])
    # 2. AI를 위한 상황 정보(Context) 구성
        prompt = f"""
            당신은 학습 스케줄 생성 로봇입니다. 

            1. 요일별 가용 시간({free_time})을 빈틈없이 전부 사용하여 30~90분 단위로 꽉 채워서 과목명을 포함한 스케줄을 작성하세요.
            2. 성적 및 추가 정보 데이터({mock_scores}), 현재 사용중인 스케쥴({plan_summary})을 분석하여 과목에 가중치를 두어 학습 계획을 세우세요.
            3. 결과는 반드시 다른 설명 없이 오직 JSON 배열로만 응답하고 advice는 200자 안으로 작성하세요.

            [반드시 이 JSON 형식을 지킬 것]

            {{
                "advice": "(여기에 학생의 취약 과목, 뭘 집중적으로 해야하는지 등 가중치 계산의 결과를 평가하여 전문적인 조언과 전략 총평을 텍스트로 작성하세요, 줄바꿈은 \\n 사용)",
                "plans": [
                    {{"day_of_week": "mon", "start_time": "18:00", "end_time": "20:00", "task_content": "수학 취약 단원 집중 공략"}},
                    ...
                ]
            }}

            """
        
        try:
            response = client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {"role": "user", "content": prompt}
                ],
                max_tokens=4096,
                response_format={"type": "json_object"},
                temperature=0.3
            )
            
            raw_content = response.choices[0].message.content
            parsed_data = json.loads(raw_content)

            # 1. 조언(advice) 추출 로직
            # AI가 {"advice": "..."} 형태로 주었을 경우를 대비
            final_advice = "조언을 생성하지 못했습니다."
            if isinstance(parsed_data, dict):
                final_advice = parsed_data.get("advice", "조언을 생성하지 못했습니다.")

            # 2. 플랜 리스트(plans) 추출 로직
            final_list = []
            if isinstance(parsed_data, list):
                final_list = parsed_data
            elif isinstance(parsed_data, dict):
                # 'plans' 또는 'new_plan' 키가 있다면 우선적으로 사용
                final_list = parsed_data.get("plans") or parsed_data.get("new_plan")
                
                # 만약 위 키값들이 없다면, 딕셔너리 값 중 리스트인 것을 자동 탐색
                if not final_list:
                    for value in parsed_data.values():
                        if isinstance(value, list):
                            final_list = value
                            break
                
                # 리스트를 끝내 못 찾았다면 비상용으로 전체 데이터를 리스트에 담음
                if not final_list:
                    final_list = [parsed_data]

            # 3. 최종 리턴 (리액트가 사용하는 키값에 정확히 매핑)
            return Response({
                "advice": final_advice,    # 추출한 조언 담기
                "new_plan": final_list     # 추출한 리스트 담기
            })
        except Exception as e:
            print(f"AI 호출 에러: {e}")
            return Response({"error": str(e)}, status=500)
        
    @action(detail=False, methods=['delete'], url_path='clear_all')
    def clear_all(self, request):
        # 현재 로그인한 사용자의 일정만 삭제
        self.get_queryset().delete()
        return Response({"message": "모든 일정이 삭제되었습니다."}, status=204)