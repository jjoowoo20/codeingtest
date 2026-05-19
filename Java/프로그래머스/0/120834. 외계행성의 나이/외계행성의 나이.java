import java.util.*;
class Solution {
    public String solution(int age) {
        String answer = "";
        String s = String.valueOf(age);
        for(int i=0; i<s.length(); i++){
            char c = s.charAt(i);
            answer+=(char)(c+49);
        }
        return answer;
    }
}