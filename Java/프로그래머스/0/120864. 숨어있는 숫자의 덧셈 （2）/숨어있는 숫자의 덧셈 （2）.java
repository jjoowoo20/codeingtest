class Solution {
    public int solution(String my_string) {
        int answer = 0;
        String num = "";

        for(int i = 0; i < my_string.length(); i++){
            char c = my_string.charAt(i);

            if(Character.isDigit(c)){
                num += c; // 숫자 이어붙이기
            } else {
                if(!num.equals("")){
                    answer += Integer.parseInt(num);
                    num = "";
                }
            }
        }

        // 마지막 숫자 처리
        if(!num.equals("")){
            answer += Integer.parseInt(num);
        }

        return answer;
    }
}