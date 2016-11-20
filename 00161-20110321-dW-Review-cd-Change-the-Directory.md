[dW Review] cd : Change the Directory
===
> doortts | 2011-03-21 월요일 오후 2:23 | [뭘, 이런걸 다?] | [원본](http://blog.doortts.com/161)

최근 IBM dW에 다소 의외의 기술문서가 올라왔다. Unix계열의 커맨드 명령어인 cd 명령어에 대한 사용법이었다. cd도 설명할 내용이 있던가? 하는 마음으로 오히려 다른 기사보다 집중해서 읽었다.

디렉토리 트리의 상하 이동
[http://www.ibm.com/developerworks/kr/aix/library/au-directorytree/index.html](http://www.ibm.com/developerworks/kr/aix/library/au-directorytree/index.html "[http://www.ibm.com/developerworks/kr/aix/library/au-directorytree/index.html]로 이동합니다.")


유닉스/리눅스/맥 유저 중 콘솔(console)을 사용하는 사용자라면 cd 명령어를 밥먹듯이 쓸 것이다.

우선 cd 명령어는 chnage the directory의 약자다. 그리고 cd 명령어에 대해서는 다음 정도만 알면 충분하다고 생각했다. (설명이 없는 건 위 링크 글을 참고하시길 :)

cd -
cd /
cd ~
cd (글자의 일부와 탭키를 이용한 자동완성)

cd *(디렉터리의 일부)
예)
/bin/application/framework 폴더로 이동하고 싶다면
cd /bin/app*/fra*



그런데 기술문서에는 cd shuffle 이라는 기능이 소개되어 있었다. 살짝 놀랐다.

/programs/v7/reports/monthly > cd v7 v8
/programs/v8/reports/monthly >


내용은 마찬가지로 링크를 참고하시길! (꽤 재밌음)

여담이지만, 대부분의 콘솔쟁이들은 터미널을 선호하지만, 사실 콘솔이 더 편한 부분과 탐색기가 더 편한 부분은 나뉘어 있으니 살 섞어쓰는게 좋은것 같다.

참고로 윈도우 탐색기에서 현재 열린 폴더로 바로 cmd 창을 띄울 일이 많다면 StEx라는 툴을 한 번 써보길 권한다. 예전에도 한 번 Stefan's Tool 이라는 내용으로 [블로그에서 소개](http://blog.doortts.com/84 "[http://blog.doortts.com/84]로 이동합니다.") 했었는데, 매우. 편하다.

![StEx.png](./attachments/StEx.png)

[현재 폴더에 cmd를 띄워주는 StExBar라는 툴]

기타 참조

[뭘, 이런걸 다?] 윈도우즈 cmd 창에서 파일/폴더이름 자동완성 하기
[http://blog.doortts.com/108](http://blog.doortts.com/108 "[http://blog.doortts.com/108]로 이동합니다.")

##### Attachments(1)
- [StEx.png](http://cfile29.uf.tistory.com/attach/192D5F334D86DF4D0E4E3F)


#### Comments

이미 알고계실지도 모르겠지만, windows vista인지 7인지 부터는 탐색기의 폴더 내부 아무데나 찍고 shift+우클릭을 하면 여기서 명령창 열기 인가 하는 메뉴가 나옵니다. 근데 소개해 주신 도구가 더 편해보이네요 ^^

 [kingori](http://kingori.egloos.com) | 2011-03-26 토요일 오후 2:25

--

와! 이런 기능이 있었군요! 

집PC가 윈도우즈7이거든요.해보니까 shift를 누를때만 뜨네요. 그냥뜨게 해주지 말입니다. ㅎ.

감사합니다!

 [doortts](http://blog.doortts.com) | 2011-03-26 토요일 오후 8:40

--
