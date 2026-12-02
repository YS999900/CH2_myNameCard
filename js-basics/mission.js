// 1단계. 회원 정보 출력

const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`);

// 2단계. 나이 구분과 기본 요금

const age = Number(ageText);

console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;

if (age <= 19) {
    ageGroup = "청소년";
    baseFee = 40000;
} else if (age < 65) {
    ageGroup = "성인";
    baseFee = 60000;
} else {
    ageGroup = "경로";
    baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

// 3단계. 주말반과 할인

let classType;
let extraFee;
  
switch (day) {
    case "토":
    case "일":
        classType = "주말반";
        extraFee = 5000;
        break;

    default:
        classType = "평일반";
        extraFee = 0;
}

// 기본 요금과 추가 요금 합산
let fee = baseFee + extraFee;

// 회원 할인 10%
if (isMember) {
    fee = Math.round(fee * 0.9);
}

// 쿠폰 할인
if (isMember && hasCoupon) {
    fee -= 5000;
}

// 회원 여부 구분
const memberLabel = isMember ? "회원" : "비회원";

// 월 수강료 출력
console.log(`${course} ${classType} · ${memberLabel} → 월 수강료 ${fee}원`);

// 4단계. 누적 수강료

// 1~6개월 누적 수강료
let total = 0;

for (let i = 1; i <= 6; i++) {
    total += fee;
    console.log(`${i}개월: ${total}원`);
}

// 30만 원 이상이 되는 첫 달 계산
total = 0;
let months = 0;

while (total < 300000) {
    total += fee;
    months++;
}

console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);