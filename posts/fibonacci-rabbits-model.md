<!-- SIMPLE -->
# 費波納契的兔子：每月增加的兔子從哪裡來？

*動物科普系列・01｜數學模型*

想像你在桌上用紙牌養兔子：一張牌代表一對兔子。你從一張新生兔對的牌開始，每到月底就數一次。牌不會消失，但不是每一張牌都能立刻生出下一張。你能猜出兔對會怎麼增加嗎？

這個點子源自比薩的李奧納多，也就是費波納契。他在 1202 年首版的《計算之書》（*Liber Abaci*）裡提出兔子問題。那是一道**數學題**，不是他真的養了一群兔子後寫下的觀察紀錄。原書讓第一對兔子在第一個月就生育；下面先用從一對新生兔出發的現代教學版來看。([Leonardo of Pisa, 1202/2002](https://doi.org/10.1007/978-1-4613-0079-3)；[Emory University, n.d.](https://math.oxford.emory.edu/site/math125/fibonacciRabbits/))

## 為什麼不是每個月都翻倍？

現代教學版有三個約定：**從一對新生兔開始**、**兔對不會死亡**、**每對兔子出生滿兩個月時第一次生出一對，之後每月再生一對**。因此一開始和滿一個月時都只有一對；滿兩、三、四個月時，依序有 2、3、5 對。([Emory University, n.d.](https://math.oxford.emory.edu/site/math125/fibonacciRabbits/))

最容易看懂的是第 4 個月：第 3 個月底已經有 **3 對**，牠們都留下來；但只有第 2 個月底就已經在場的 **2 對**，到了第 4 個月底夠成熟能繁殖。所以是 **3 對留下＋2 對新生＝5 對**。

<figure class="article-figure">
  <img src="assets/fibonacci-rabbit-pairs.svg" width="520" height="180" loading="lazy" alt="三個實線框代表原有的三對兔，兩個虛線框代表新生的兩對兔；合計五對。">
  <figcaption>圖 1｜第 4 個月底怎麼得到 5 對？每格代表一對兔子。實線框是上月底留下來的兔對；虛線框是本月新生的兔對。依 <a href="https://math.oxford.emory.edu/site/math125/fibonacciRabbits/">Emory University（n.d.）</a> 的教學模型自繪，非觀察數據。</figcaption>
</figure>

<strong>換你算：</strong>如果第 4 個月底有 5 對，第 5 個月底有幾對？答案是 **8 對**。原有 5 對全留下，本月的新生數等於第 3 個月底的 3 對。關鍵不是背下 5、8、13，而是知道**回頭兩個月，才能數出這個月有哪些兔對可以生育**。

## 看見相同的數字，就代表同一條自然法則嗎？

不一定。相鄰兩項的比值會逐漸接近約 1.618 的黃金比例，但那是數列的數學性質。有人真的數過向日葵種子排列形成的螺旋，發現有些螺旋數符合費波納契數，也有些不符合，甚至有些樣本很難數出明確的螺旋。兔子的故事教我們如何由規則推出數字；向日葵研究則提醒我們，**自然界是否吻合，要用資料檢驗**。([Swinton et al., 2016](https://doi.org/10.1098/rsos.160091))

## 參考文獻

- Emory University. (n.d.). *Fibonacci’s rabbits*. https://math.oxford.emory.edu/site/math125/fibonacciRabbits/
- Leonardo of Pisa. (2002). *Fibonacci’s Liber Abaci: A translation into modern English of Leonardo Pisano’s book of calculation* (L. E. Sigler, Trans.). Springer. https://doi.org/10.1007/978-1-4613-0079-3 (Original work published 1202)
- Swinton, J., Ochu, E., & The MSI Turing’s Sunflower Consortium. (2016). Novel Fibonacci and non-Fibonacci structure in the sunflower: Results of a citizen science experiment. *Royal Society Open Science, 3*(5), Article 160091. https://doi.org/10.1098/rsos.160091

<!-- PROFESSIONAL -->
# 費波納契的兔子：每月增加的兔子從哪裡來？

*動物科普系列・01｜數學模型*

兔子問題是一個**離散時間、包含成熟延遲的族群模型**。它的用途是說明遞迴如何從假設推出來，而不是估計真實兔子的繁殖率。

## 居留的兔對加上新生的兔對

設 <var>R</var><sub>m</sub> 為從一對新生兔出發、經過 <var>m</var> 個月後的總兔對數。每對出生滿兩個月時第一胎、此後每月新增一對，且沒有死亡或移出；第一個月還沒有新生兔對，所以 <var>R</var><sub>0</sub>＝<var>R</var><sub>1</sub>＝1。第 <var>m</var> 個月能繁殖的兔對恰好是第 <var>m</var>−2 個月底已經存在的兔對，因此第 <var>m</var> 個月底的總數可拆成：([Emory University, n.d.](https://math.oxford.emory.edu/site/math125/fibonacciRabbits/))

> **<var>R</var><sub>m</sub> ＝ <var>R</var><sub>m−1</sub> ＋ <var>R</var><sub>m−2</sub>，<var>m</var> ≥ 2。**
>
> 本月底總數＝上月底留下來的兔對＋本月新生的兔對。

<figure class="article-figure">
  <img src="assets/fibonacci-rabbit-pairs.svg" width="520" height="180" loading="lazy" alt="三個實線框表示 R3 的三對兔，兩個虛線框表示數量等於 R2 的新生兔對；R4 等於五對。">
  <figcaption>圖 1｜以 <var>m</var>＝4 驗算。實線框表示 <var>R</var><sub>3</sub>＝3，虛線框表示本月的 2 對新生兔，數量等於 <var>R</var><sub>2</sub>。依 <a href="https://math.oxford.emory.edu/site/math125/fibonacciRabbits/">Emory University（n.d.）</a> 的教學模型自繪。</figcaption>
</figure>

## 同一個遞迴，為什麼一年有兩種答案？

現代常用 <var>F</var><sub>0</sub>＝0、<var>F</var><sub>1</sub>＝1，並定義 <var>F</var><sub>n</sub>＝<var>F</var><sub>n−1</sub>＋<var>F</var><sub>n−2</sub>。由於教學版的起點是 1、1，其兔對數對應到 <var>R</var><sub>m</sub>＝<var>F</var><sub>m＋1</sub>，不是從 0 對開始。按這個定義，12 個月後是 <var>F</var><sub>13</sub>＝233 對。如果改用原書第 12 章的起始條件，第一對在第一個月就能生育，起始計數是 1、2，12 個月後成為 <var>F</var><sub>14</sub>＝377 對。**差別在起始條件，不在遞迴規則。** ([Leonardo of Pisa, 1202/2002, 第 12 章](https://doi.org/10.1007/978-1-4613-0079-3)；[Phillips, 2013：拉丁原題及月份表](https://www.math.stonybrook.edu/~tony/archive/118s13/fibonacci.html))

這個遞迴的相鄰比值極限為黃金比例：若比值收斂到正數 <var>r</var>，則有 <var>r</var>＝1＋1/<var>r</var>，正根是 (1＋√5)/2。這個等式說明極限為何是這個值，本身不是收斂的證明。任何解讀都要留在模型的界線內：如果兔對可能死亡、每次後代數不固定，便不能直接沿用上述兩項相加來預測族群。

## 用向日葵練習區分模型與資料

[Swinton et al.（2016）](https://doi.org/10.1098/rsos.160091) 的公民科學研究蒐集向日葵種盤資料，依明示的規則辨識順、逆時針的螺旋族。在可信度最高的資料子集中，**768 筆螺旋數有 565 筆是費波納契數**；這裡數的是螺旋計數，**不是 768 朵向日葵**。研究也記錄了不符合費波納契結構的種盤，以及無法指派明確螺旋數的種盤。看到費波納契數是一項觀察；要解釋植物如何長出這些圖樣，還需要能接受例外檢驗的生長模型。

## 參考文獻

- Emory University. (n.d.). *Fibonacci’s rabbits*. https://math.oxford.emory.edu/site/math125/fibonacciRabbits/
- Leonardo of Pisa. (2002). *Fibonacci’s Liber Abaci: A translation into modern English of Leonardo Pisano’s book of calculation* (L. E. Sigler, Trans.). Springer. https://doi.org/10.1007/978-1-4613-0079-3 (Original work published 1202)
- Phillips, T. (2013, March). *Fibonacci on rabbits*. Stony Brook University. https://www.math.stonybrook.edu/~tony/archive/118s13/fibonacci.html
- Swinton, J., Ochu, E., & The MSI Turing’s Sunflower Consortium. (2016). Novel Fibonacci and non-Fibonacci structure in the sunflower: Results of a citizen science experiment. *Royal Society Open Science, 3*(5), Article 160091. https://doi.org/10.1098/rsos.160091
