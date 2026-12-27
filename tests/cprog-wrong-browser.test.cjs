const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict');
const bad=[
 [1,'#include <stdio.h>\nint main(){int a,b;scanf("%d%d",&a,&b);printf("%d %d",a*b,a+b);}'],
 [4,'#include <stdio.h>\nint main(){int n;scanf("%d",&n);puts(n%2==0?"Yes":"No");}'],
 [5,'#include <stdio.h>\nint main(){int n;scanf("%d",&n);puts(n==153?"Yes":"No");}'],
 [11,'#include <stdio.h>\nint main(){int a[5],i,j,t;for(i=0;i<5;i++)scanf("%d",a+i);for(i=0;i<5;i++)for(j=i+1;j<5;j++)if(a[i]>a[j])t=a[i],a[i]=a[j],a[j]=t;for(i=0;i<5;i++)printf("%d ",a[i]);}'],
 [13,'#include <stdio.h>\nint main(){int a,b;scanf("%d%d",&a,&b);printf("1 %d",a*b);}'],
 [14,'#include <stdio.h>\nint main(){puts("211 223 227 229 233 239 241 251 257 263 269 271 277 281 283 289 293");}'],
 [16,'#include <stdio.h>\nint main(){int n,x=1;scanf("%d",&n);for(int i=1;i<n;i++)x*=i;printf("%d",x);}']
];
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.EDGE_PATH,args:['--no-sandbox']});const p=await b.newPage();await p.goto(process.env.TEST_URL || 'http://127.0.0.1:8877/?course=c');for(const [n,code] of bad){await p.evaluate(n=>CPROG.startOne('cprog-'+String(n).padStart(2,'0')),n);await p.locator('#cprog-code').fill(code);await p.locator('[data-submit]').click();await p.waitForFunction(()=>!document.querySelector('[data-submit]').disabled,null,{timeout:120000});const out=await p.locator('#cprog-judge pre').innerText();assert.match(out,/未匹配参考约定/);console.log('Q'+n+' common error detected');}await b.close()})().catch(e=>{console.error(e);process.exit(1)});
