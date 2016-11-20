간편한 Subversion server 툴 visualsvn server
===
> doortts | 2008-11-27 목요일 오후 12:50 | Better SW Development | [원본](http://blog.doortts.com/64)

팀내에서 간소히 사용할 SCM 툴로 subversion 을 물망에 놓고

tigris.org 사이트에서 다운 받으려고 보니, 아래와 같은 VisualSVN server 라는 툴이 링크중에 있더군요.

놀랍게도 apache + subversion server + 관리콘솔 까지 한 방에 해결되더군요.

https 도 지원하고, 게다가 사용법은 얼마나 쉽던지요.

[http://www.visualsvn.com/](http://www.visualsvn.com/)

![zrclip_001p4dfcf77f.png](./attachments/zrclip_001p4dfcf77f.png)

![manager[1].png]([##_ATTACH_PATH_##]/kk8.png)

![zrclip_002n6aaaebf5.png](./attachments/zrclip_002n6aaaebf5.png)

그리고 **무료**입니다.

그런데 클라이언트들(subclipse, tortoise)과 연동 테스트를 마쳐보고, 신나서 팀 서버에 설치하려고 보니 설치가 안되더군요.

**이유는?**

서버가 windows 2000 server 버전인겁니다. 위 툴은 2003부터 지원... -_-;;

인스톨시작전에 체크해서 설치를 막아버립니다. 굳이 막을 필요까지는 없었는데, 내부 사정이야 모르죠.

collabnet 의 오리지날 subversion server 는 설치가 되는데, 팀내 관리할 분에게 커맨드를 배우라고 할 수도 없는 형편인지라, 조금 난감해 지더군요.

팀서버가 windows 2000인것도 조금 아쉽고, windows 2000을 지원하지 않는 것도 아쉽습니다만, 어쩔수 있겠습니까?

어쨌든 windows 환경에서 쉽게 사용하기에는 꽤 괜찮은 툴인것 같습니다.

물론, 숨겨진 버그같은게 없다는 가정하에서 말입니다만.

ps. trac 하고 연동도 쉽게 되는군요.

[http://www.visualsvn.com/server/trac/](http://www.visualsvn.com/server/trac/)

![zrclip_003n147b2c07.png](./attachments/zrclip_003n147b2c07.png)
##### Attachments(4)
- [zrclip_001p4dfcf77f.png](./attachments/zrclip_001p4dfcf77f.png)
- [zrclip_002n6aaaebf5.png](./attachments/zrclip_002n6aaaebf5.png)
- [manager[1].png](http://kk8.png.tistory.com/attach/undefined)
- [zrclip_003n147b2c07.png](./attachments/zrclip_003n147b2c07.png)


#### Comments

VisualSVN.
이거 프리 아닌것같아요 ^^
다운로드페이지 가보니까
위에 30일 사용가능한 라이센스라고 써있던데요 ^^;;;

 [GNUNIX](http://www.gnunix.co.kr) | 2009-03-17 화요일 오전 11:42

--

안녕하세요? VisualSVN은 이야기 주신데로 Free가 아니고요, 여기 소개한 VisualSvn Server 는 Free입니다. :) 의견 주셔서 감사합니다.

 [doortts](http://blog.doortts.com) | 2009-03-17 화요일 오후 4:22

--
