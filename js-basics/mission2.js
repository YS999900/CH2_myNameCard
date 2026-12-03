// 5번. 요금 규칙을 함수로 나누기

// 호이스팅 확인
console.log(`호이스팅 확인 : ${getBaseFee(17)}원`);

// 연령별 기본 요금 (함수 선언문)
function getBaseFee(age) {
    if (Number.isNaN(age)) {
        return null;
    }

    if (age <= 19) {
        return 40000;
    } else if (age < 65) {
        return 60000;
    } else {
        return 30000;
    }
}

// 주말 추가 요금 (함수 표현식)
const getWeekendFee = function (day) {
    switch(day){
        case "토":
        case "일":
            return 5000;

        default:
            return 0;
    }
}

// 회원 및 쿠폰 할인 (화살표 함수)
const applyDiscount = (fee, isMember, hasCoupon = false) => {
    if(!isMember) {
        return fee;
    }

    fee = Math.round(fee * 0.9)

    if(hasCoupon) {
        fee -= 5000;
    }
    return fee;
}

// 최종 수강료 계산 (함수 선언문)
function calcFee(ageText, day, isMember, hasCoupon) {
    const age = Number(ageText);
    const baseFee = getBaseFee(age);

    if (baseFee === null){
        return null;
    }

    const extraFee = getWeekendFee(day)
    const fee = baseFee + extraFee;

    return applyDiscount(fee, isMember, hasCoupon);
}

// 수강료 출력
console.log(`이수영: ${calcFee("17", "토", true, true)}원`);
console.log(`김칸트: ${calcFee("30", "화", true)}원`);
console.log(`정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`);

// 6번. 객체 배열과 콜백으로 명단 처리하기

console.log("=== 수강생 명단 ===");

// 수강생 객체 배열
const members = [
    {
        name: "이수영",
        ageText: "17",
        day: "토",
        isMember: true,
        hasCoupon: true
    },
    {
        name: "김칸트",
        ageText: "30",
        day: "화",
        isMember: true,
        hasCoupon: false
    },
    {
        name: "박건강",
        ageText: "70",
        day: "일",
        isMember: false,
        hasCoupon: true
    },
    {
        name: "최하늘",
        ageText: "45",
        day: "수",
        isMember: false,
        hasCoupon: false
    }
];

// 배열 마지막에 수강생 추가
members.push({
    name: "정우주",
    ageText: "abc",
    day: "월",
    isMember: false,
    hasCoupon: false
});

// 배열 맨 앞에 수강생 추가
members.unshift({
    name: "한바다",
    ageText: "8",
    day: "일",
    isMember: true,
    hasCoupon: false
});

// 수강생 수, 첫 번째, 마지막 수강생 출력
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`);

// 콜백 함수 실행
function forEachMember(list, action) {
    for (const member of list) {
        action(member);
    }
}

// 이름과 수강료를 저장할 배열
const names = [];
const fees = [];

// 수강생별 수강료 계산
forEachMember(members, (m) => {
    names.push(m.name);

    const memberFee = calcFee(
        m.ageText,
        m.day,
        m.isMember,
        m.hasCoupon
    );

    // 나이가 올바르지 않은 경우
    if (memberFee === null) {
        console.log(`${m.name}: 나이를 확인해 주세요`);
        return;
    }

    // 계산된 수강료 저장
    fees.push(memberFee);

    console.log(`${m.name}: ${memberFee}원`);
});

// 수강료 합계 계산
let total = 0;

for (const fee of fees) {
    total += fee;
}

// 평균 수강료 계산
const average = Math.round(total / fees.length);

// 합계와 평균 출력
console.log(`계산 완료 ${fees.length}명 · 합계 ${total.toLocaleString("ko-KR")}원 · 평균 ${average.toLocaleString("ko-KR")}원`);

// 수강생 검색
console.log(`박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`);

// 기존 수강생 네 명 추출
const originalMembers = names.slice(1, 5);

console.log(`기존 수강생: ${originalMembers}`);

// 7번. 센터 정보를 객체로 관리하고 JSON으로 저장하기
// ========================================

console.log("=== 센터 정보 JSON ===");

// 센터 객체 생성
const center = {
    name: "KANT 체육센터",
    phone: "02-123-4567",
    courses: ["수영기초", "아쿠아로빅"],
    memo: "임시 메모"
};

// 전화번호 수정
center.phone = "02-765-4321";

// 메모 속성 삭제
delete center.memo;

// 운영 시작 시간 추가
center.openTime = "06:00";

// 강좌 추가
center.courses.push("필라테스");

// 월 수강료 합계 추가
center.monthlyTotal = total;

// 객체를 JSON 문자열로 변환
const json = JSON.stringify(center);

console.log(json);

// JSON 문자열을 객체로 변환
const saved = JSON.parse(json);

// 자료형 확인
console.log(typeof json, typeof saved);

// 최종 센터 정보 출력
console.log(`${saved.name} · 강좌 ${saved.courses.length}개 
    (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 
    ${saved.monthlyTotal.toLocaleString("ko-KR")}원`);