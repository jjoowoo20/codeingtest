class Solution {
    public int solution(int num1, int num2) {
        int answer = 0;
        double dbnum1 = num1;
        double dbnum2 = num2;
        answer = (int)(dbnum1/dbnum2*1000);
        return answer;
    }
}