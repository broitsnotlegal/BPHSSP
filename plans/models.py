from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models
from django.conf import settings

class UserManager(BaseUserManager):
    def create_user(self, student_id, password=None, **extra_fields):
        if not student_id:
            raise ValueError('학번은 필수입니다.')
        user = self.model(student_id=student_id, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, student_id, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(student_id, password, **extra_fields)
class User(AbstractUser):
    student_id = models.IntegerField(unique=True) # 학번을 정수로, 유일값으로 저장
    username = None # 기본 username 사용 안 함
    
    USERNAME_FIELD = 'student_id' # 로그인 아이디로 학번 사용
    REQUIRED_FIELDS = []
    objects = UserManager() # 커스텀 매니저 연결

    def __str__(self):
        return str(self.student_id)

class StudyPlan(models.Model):
    # 유저 ID (나중에 로그인 기능 넣을 때 연결)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    # 요일 (월, 화, 수...)
    day_of_week = models.CharField(max_length=10)
    # 시작 및 종료 시간
    start_time = models.TimeField()
    end_time = models.TimeField()
    # 공부 내용
    task_content = models.TextField()
    # 완료 여부
    is_completed = models.BooleanField(default=False)
    # 생성 날짜 (자동 기록)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        # 반드시 문자열로 리턴해야 합니다!
        return f"{self.task_content} ({self.day_of_week})"