import{_ as n,o as a,c as e,a7 as p}from"./chunks/framework.C682hF5f.js";const u=JSON.parse('{"title":"AST 抽象语法树","description":"⚠️ 提示：本文档使用 recast 库操作 AST。当前更主流的方式是使用 @babel/parser + @babel/traverse + @babel/types，但 recast 的优势在于…","frontmatter":{"description":"⚠️ 提示：本文档使用 recast 库操作 AST。当前更主流的方式是使用 @babel/parser + @babel/traverse + @babel/types，但 recast 的优势在于…","tags":["前端"]},"headers":[],"relativePath":"frontend/工具与库/AST抽象语法树.md","filePath":"frontend/工具与库/AST抽象语法树.md","lastUpdated":1798706644000}'),l={name:"frontend/工具与库/AST抽象语法树.md"};function i(r,s,t,c,o,b){return a(),e("div",null,s[0]||(s[0]=[p(`<h1 id="ast-抽象语法树" tabindex="-1">AST 抽象语法树 <a class="header-anchor" href="#ast-抽象语法树" aria-label="Permalink to &quot;AST 抽象语法树&quot;">​</a></h1><blockquote><p><strong>⚠️ 提示：本文档使用 <code>recast</code> 库操作 AST。当前更主流的方式是使用 <code>@babel/parser</code> + <code>@babel/traverse</code> + <code>@babel/types</code>，但 <code>recast</code> 的优势在于保留代码格式。两者可互补使用。</strong></p></blockquote><p>官方文档查看链接：<a href="https://developer.mozilla.org/zh-CN/docs/Mozilla/Projects/SpiderMonkey/Parser_API" target="_blank" rel="noreferrer">AST 对象文档</a> 文档参考链接：<a href="https://segmentfault.com/a/1190000016231512" target="_blank" rel="noreferrer">AST 抽象语法树</a> 插件：<code>npm i recast</code>;</p><h2 id="常用方法" tabindex="-1">常用方法 <a class="header-anchor" href="#常用方法" aria-label="Permalink to &quot;常用方法&quot;">​</a></h2><ul><li>解析代码：<code>recast.parse(code)</code></li><li>输出代码：<code>recast.print(ast).code</code></li><li>输出美化代码：<code>recast.prettyPrint(ast, { tabWidth: 2 }).code</code></li><li>读取文件：<code>recast.run(function(ast, printSource) {})</code></li><li>节点遍历：<code>recast.visit(ast, {visitExpressionStatement:function(path){}})</code></li></ul><h2 id="解析代码" tabindex="-1">解析代码 <a class="header-anchor" href="#解析代码" aria-label="Permalink to &quot;解析代码&quot;">​</a></h2><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> code</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> \`</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">function add(a, b) {</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">  return a + b;</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">}</span></span>
<span class="line"><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">\`</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> ast</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> recast.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">parse</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(code)</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br></div></div><h2 id="recast-types-builders-制作模具" tabindex="-1">recast.types.builders 制作模具 <a class="header-anchor" href="#recast-types-builders-制作模具" aria-label="Permalink to &quot;recast.types.builders 制作模具&quot;">​</a></h2><p>用来修改代码，里面包含所有的 AST 工具，AST 可以去<a href="https://developer.mozilla.org/zh-CN/docs/Mozilla/Projects/SpiderMonkey/Parser_API" target="_blank" rel="noreferrer">AST 对象文档</a>查看</p><div class="language-text vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>const {</span></span>
<span class="line"><span>  variableDeclaration,</span></span>
<span class="line"><span>  variableDeclarator,</span></span>
<span class="line"><span>  functionExpression</span></span>
<span class="line"><span>} = recast.types.builders;</span></span>
<span class="line"><span>ast.program.body[0] = variableDeclaration(&#39;const&#39;, [</span></span>
<span class="line"><span>  variableDeclarator(add.id, functionExpression(null, add.params, add.body))</span></span>
<span class="line"><span>])</span></span>
<span class="line"><span>const output = recast.print(ast).code;</span></span>
<span class="line"><span>// 输出美化格式的代码</span></span>
<span class="line"><span>// const output = recast.prettyPrint(ast, { tabWidth: 2 }).code;</span></span>
<span class="line"><span>console.log(output)</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br></div></div><h2 id="命令行文件读取-recast-run" tabindex="-1">命令行文件读取 recast.run <a class="header-anchor" href="#命令行文件读取-recast-run" aria-label="Permalink to &quot;命令行文件读取 recast.run&quot;">​</a></h2><p>创建 read.js</p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> recast</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> require</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;recast&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">recast.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">run</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">function</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">ast</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, </span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">printSource</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  printSource</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(ast)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br></div></div><p>命令行输入</p><div class="language-bash vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">bash</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> read</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> demo.js</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><h2 id="节点遍历-recast-visit" tabindex="-1">节点遍历 recast.visit <a class="header-anchor" href="#节点遍历-recast-visit" aria-label="Permalink to &quot;节点遍历 recast.visit&quot;">​</a></h2><div class="language-text vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>recast.run(function(ast, printSource) {</span></span>
<span class="line"><span>  recast.visit(ast, {</span></span>
<span class="line"><span>    visitExpressionStatement: function(path) {</span></span>
<span class="line"><span>      const node = path.node;</span></span>
<span class="line"><span>      return false;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  })</span></span>
<span class="line"><span>})</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br></div></div><p>注意：</p><ul><li>想遍历什么就在前面加<code>visit</code></li><li>每个节点遍历必须<code>return false</code>，或者 <code>this.traverse(path)</code>，否则报错；</li><li>遍历中想输出 ast 对象，就使用<code>console.log(node)</code>，想输出 ast 对象对应的源码，可以<code>printSource(node)</code></li><li><code>#!/usr/bin/env node</code> 在所有使用<code>recast.run()</code>的文件顶部都需要加入这一行</li></ul><h2 id="判断-ast-对象类型" tabindex="-1">判断 AST 对象类型 <a class="header-anchor" href="#判断-ast-对象类型" aria-label="Permalink to &quot;判断 AST 对象类型&quot;">​</a></h2><p>TNT，recast.types.namedTypes</p><ul><li><code>TNT.Node.assert(node)</code> 判断 node 不为 Node 时，正确不输出，错误全局报错</li><li><code>TNT.Node.check(node)</code> 判断 node 是否与 Node 一致，Node 为 AST 对象，比如 ExpressionStatement</li></ul><h2 id="实战操作替换" tabindex="-1">实战操作替换 <a class="header-anchor" href="#实战操作替换" aria-label="Permalink to &quot;实战操作替换&quot;">​</a></h2><p>可以使用在线 ast 语法树，输入想要转换的结构，获取对应的节点类型，之后进行替换</p><div class="language-text vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#!/usr/bin/env node</span></span>
<span class="line"><span>const recast = require(&quot;recast&quot;);</span></span>
<span class="line"><span>const {</span></span>
<span class="line"><span>  identifier: id,</span></span>
<span class="line"><span>  expressionStatement,</span></span>
<span class="line"><span>  memberExpression,</span></span>
<span class="line"><span>  assignmentExpression,</span></span>
<span class="line"><span>  arrowFunctionExpression</span></span>
<span class="line"><span>} = recast.types.builders</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const fs = require(&#39;fs&#39;)</span></span>
<span class="line"><span>const path = require(&#39;path&#39;)</span></span>
<span class="line"><span>// 截取参数</span></span>
<span class="line"><span>const options = process.argv.slice(2)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//如果没有参数，或提供了-h 或--help选项，则打印帮助</span></span>
<span class="line"><span>if(options.length===0 || options.includes(&#39;-h&#39;) || options.includes(&#39;--help&#39;)){</span></span>
<span class="line"><span>  console.log(\`</span></span>
<span class="line"><span>    采用commonjs规则，将.js文件内所有函数修改为导出形式。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    选项： -r  或 --rewrite 可直接覆盖原有文件</span></span>
<span class="line"><span>    \`)</span></span>
<span class="line"><span>  process.exit(0)</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 只要有-r 或--rewrite参数，则rewriteMode为true</span></span>
<span class="line"><span>let rewriteMode = options.includes(&#39;-r&#39;) || options.includes(&#39;--rewrite&#39;)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 获取文件名</span></span>
<span class="line"><span>const clearFileArg = options.filter((item)=&gt;{</span></span>
<span class="line"><span>  return ![&#39;-r&#39;,&#39;--rewrite&#39;,&#39;-h&#39;,&#39;--help&#39;].includes(item)</span></span>
<span class="line"><span>})</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 只处理一个文件</span></span>
<span class="line"><span>let filename = clearFileArg[0]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const writeASTFile = function(ast, filename, rewriteMode){</span></span>
<span class="line"><span>  const newCode = recast.print(ast).code</span></span>
<span class="line"><span>  if(!rewriteMode){</span></span>
<span class="line"><span>    // 非覆盖模式下，将新文件写入*.export.js下</span></span>
<span class="line"><span>    filename = filename.split(&#39;.&#39;).slice(0,-1).concat([&#39;export&#39;,&#39;js&#39;]).join(&#39;.&#39;)</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  // 将新代码写入文件</span></span>
<span class="line"><span>  fs.writeFileSync(path.join(process.cwd(),filename),newCode)</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>recast.run(function (ast, printSource) {</span></span>
<span class="line"><span>  let funcIds = []</span></span>
<span class="line"><span>  recast.types.visit(ast, {</span></span>
<span class="line"><span>    visitFunctionDeclaration(path) {</span></span>
<span class="line"><span>      //获取遍历到的函数名、参数、块级域</span></span>
<span class="line"><span>      const node = path.node</span></span>
<span class="line"><span>      const funcName = node.id</span></span>
<span class="line"><span>      const params = node.params</span></span>
<span class="line"><span>      const body = node.body</span></span>
<span class="line"><span></span></span>
<span class="line"><span>      funcIds.push(funcName.name)</span></span>
<span class="line"><span>      const rep = expressionStatement(assignmentExpression(&#39;=&#39;, memberExpression(id(&#39;exports&#39;), funcName),</span></span>
<span class="line"><span>        arrowFunctionExpression(params, body)))</span></span>
<span class="line"><span>      path.replace(rep)</span></span>
<span class="line"><span>      return false</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  })</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>  recast.types.visit(ast, {</span></span>
<span class="line"><span>    visitCallExpression(path){</span></span>
<span class="line"><span>      const node = path.node;</span></span>
<span class="line"><span>      if (funcIds.includes(node.callee.name)) {</span></span>
<span class="line"><span>        node.callee = memberExpression(id(&#39;exports&#39;), node.callee)</span></span>
<span class="line"><span>      }</span></span>
<span class="line"><span>      return false</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  })</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  writeASTFile(ast,filename,rewriteMode)</span></span>
<span class="line"><span>})</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br></div></div><h2 id="类型示例" tabindex="-1">类型示例 <a class="header-anchor" href="#类型示例" aria-label="Permalink to &quot;类型示例&quot;">​</a></h2><p><img src="https://raw.githubusercontent.com/caolinchao2/blogimg/main/img/image-20240712164855876.png" alt="image-20240712164855876" loading="lazy"></p><h2 id="ast-文章推荐" tabindex="-1">AST 文章推荐 <a class="header-anchor" href="#ast-文章推荐" aria-label="Permalink to &quot;AST 文章推荐&quot;">​</a></h2><ul><li><a href="https://juejin.cn/post/6923936548027105293" target="_blank" rel="noreferrer">像玩 jQuery 一样玩 AST</a></li><li>[阿里妈妈出的新工具，给批量修改项目代码减轻了痛苦](</li></ul>`,29)]))}const h=n(l,[["render",i]]);export{u as __pageData,h as default};
