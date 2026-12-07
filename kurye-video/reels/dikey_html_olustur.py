V='/home/user/mikro/kurye-video/video/'
L=open(V+'animasyon.html',encoding='utf-8').read().split('\n')
head='\n'.join(L[:179])
def rep(a,b):
    global head
    assert head.count(a)==1,a; head=head.replace(a,b)
rep('html,body{width:1920px;height:1080px','html,body{width:1080px;height:1920px')
rep('#stage{position:relative;width:1920px;height:1080px','#stage{position:relative;width:1080px;height:1920px')
rep('left:260px;top:-160px;','left:-160px;top:160px;')
rep('.list .er{margin:4px 0!important;font-size:54px!important}','.list .er{margin:10px 0!important;font-size:46px!important}')
rep('#secTag{position:absolute;left:40px;top:34px','#secTag{position:absolute;left:40px;top:120px')
rep('#counter{position:absolute;right:50px;top:40px','#counter{position:absolute;right:50px;top:110px')
js=open(V+'dikey_sahneler.js',encoding='utf-8').read()
open(V+'animasyon_dikey.html','w',encoding='utf-8').write(head+'\n'+js+'\nseek(0);\n</script>\n</body>\n</html>\n')
print('ok')
