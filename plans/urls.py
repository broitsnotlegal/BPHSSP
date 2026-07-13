from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import MyProfileView, RegisterView, StudyPlanViewSet

urlpatterns = [
    # 로그인 주소: /api/login/ 으로 요청하면 토큰을 줌
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    # 토큰이 만료됐을 때 새로 갱신하는 주소
    path('my-profile/', MyProfileView.as_view(), name='my-profile'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('register/', RegisterView.as_view(), name='register'),
    
    path('api/studyplan/generate_ai_plan/', StudyPlanViewSet.as_view({ 'post': 'generate_ai_plan'})),
    path('studyplan/', StudyPlanViewSet.as_view({'get': 'list', 'post': 'create'}), name='study-plan-list'),

    path('studyplan/<int:pk>/', StudyPlanViewSet.as_view({
        'get': 'retrieve', 
        'put': 'update', 
        'patch': 'partial_update', 
        'delete': 'destroy'
    }), name='study-plan-detail'),
]