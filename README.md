# 파리·런던 여행 앱

일정, 예약 체크리스트, 정산을 한곳에서 보는 홈 화면 앱이에요.

## 깃허브에 올리기

1. 깃허브에서 새 저장소(Public)를 만들어요.
2. 이 폴더의 파일을 모두 저장소 맨 위에 올려요.
3. 저장소의 Settings → Pages에서 "Deploy from a branch", main, / (root)를 고르고 저장해요.
4. 몇 분 뒤 `https://아이디.github.io/저장소이름/` 주소를 휴대폰에서 열고 홈 화면에 추가해요.

## 저장 방식

- **기본:** 고친 내용이 각자 기기에만 저장돼요. 맨 아래 "백업과 옮기기"로 파일을 주고받을 수 있어요.
- **함께 쓰기:** 아래처럼 Firebase를 연결하면, 같은 주소를 여는 사람들이 같은 내용을 함께 보고 고쳐요.

## 함께 쓰기 설정 (Firebase, 무료)

메뉴 이름은 조금 다를 수 있어요.

1. https://console.firebase.google.com 에서 프로젝트를 만들어요.
2. 왼쪽 "빌드" → "Firestore Database" → "데이터베이스 만들기"를 눌러요. 위치는 아무 곳이나 괜찮아요.
3. "규칙" 탭에 아래 내용을 붙여 넣고 "게시"를 눌러요.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /trips/paris-london-2027/{document=**} {
      allow read, write: if true;
    }
  }
}
```

4. 프로젝트 설정(톱니바퀴) → "내 앱" → 웹 앱(`</>`)을 추가하고, 화면에 나오는 `firebaseConfig` 내용을 복사해요.
5. `config.js`의 `firebase: null`을 `firebase: { ...복사한 내용... }`으로 바꿔서 깃허브에 다시 올려요.

처음 여는 사람의 화면에서 기본 일정이 자동으로 들어가요.

## 알아둘 점

- 주소를 아는 사람은 누구나 볼 수 있고, 함께 쓰기를 켜면 누구나 고칠 수 있어요.
- 파일을 고쳐 올린 뒤 화면이 그대로면 `sw.js`의 `trip-v7` 숫자를 올려요.
