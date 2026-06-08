function solution(money) {
    var answer = [2];
    answer[0] = Math.floor(money / 5500);
    answer[1] = money % 5500;
    return answer;
}