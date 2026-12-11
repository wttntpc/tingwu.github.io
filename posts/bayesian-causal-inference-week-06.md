<!-- SIMPLE -->
# 貝氏因果推論學習筆記 06：檢定不能事後挑——Combined FRT 與 Monte Carlo 隨機化推論

> **每週課程紀錄｜2026/10/20**
> 這週延續 Fisher 隨機化檢定：不同統計量會看到不同型態的效果，但不能看完資料後只挑最小的 p 值。當合法分派多到無法全部列舉時，則可以用 Monte Carlo 抽樣近似。

[回到統計學習地圖](#/learning/statistics) · [上一篇：估計目標與隨機化設計](#/post/bayesian-causal-inference-week-05)

## 先選問題，才選統計量

同一個「兩組是否不同」其實可能包含不同問題：

- **平均數差**適合捕捉整體位置的移動。
- **排名型統計量**較不容易被單一極端值牽動，但也會壓縮極端反應的大小。
- **Kolmogorov–Smirnov（KS）統計量**比較兩組經驗分布，能看見平均數沒變、但分散程度或形狀改變的情況。

作業中的三個小例子很有幫助：

1. 對照組 `(0, 1, 2, 3)`、處置組 `(2, 3, 4, 5)`：每個人都向上移，平均數差很直觀。
2. 對照組 `(0, 0, 0, 0)`、處置組 `(0, 0, 0, 8)`：差異集中在一位極端反應者；排名轉換可能反而淡化這個訊號。
3. 對照組 `(-1, -1, 1, 1)`、處置組 `(-3, -3, 3, 3)`：兩組平均都是 0，但分布寬度不同；只看平均數會完全看不到。

所以，沒有一把尺在所有情境都最好。關鍵不是事後尋找「最顯著的尺」，而是先說清楚科學問題想偵測哪一種差異。

## 為什麼不能挑最小的 p 值？

假設同一份資料用四種統計量得到 `0.041、0.033、0.064、0.018`。如果只報告最小的 `0.018`，看似得到顯著結果，實際上卻把「試四次再挑一次」藏起來了。

若四個檢定彼此獨立、每個都用 `α = .05`，至少一次誤拒真虛無假設的機率是：

<div class="article-equation">1 − (1 − 0.05)⁴ ≈ 0.185</div>

也就是大約 18.5%，而不是原本以為的 5%。這只是「彼此獨立」時的示意；真實統計量往往相關，不能把 18.5% 當成所有研究的固定答案。但核心警告不變：**若選擇規則使用了資料，虛無分布也必須包含同一套選擇規則。**

## 三種比較誠實的做法

### 1. 收資料前指定主要統計量

最清楚的做法，是在研究計畫或預先註冊中先寫明主要結果、主要統計量與方向。其他分析可以保留為次要或探索性結果，但不能在看完資料後互換身分。

### 2. Combined Fisher randomization test

先對每一個合法分派都重算所有統計量的 p 值，再把最小 p 值定義成新的組合統計量：

<div class="article-equation">S(z) = min{p₁(z), p₂(z), …, pₖ(z)}</div>

真正的 combined p 值，是比較所有合法分派中有多少個 `S(z)` 小於等於觀察到的 `Sobs`。也就是把「挑最小值」這個動作本身放進隨機化分布，而不是假裝只做了一次檢定。

這個方法仍需要足以補回所有潛在結果的 **sharp null**。若只有「平均效果為 0」的 weak null，無法唯一還原 Science Table，就不能直接套用同一個 FRT。

### 3. Bonferroni 校正

若共有 `K` 個檢定，把每一個檢定門檻改成 `α/K`。它不要求各檢定互相獨立，也不需要 sharp null；代價是通常比較保守，尤其當統計量高度相關時，可能犧牲檢定力。

## 排法太多時，用 Monte Carlo 近似

小型研究可以列舉全部合法分派；樣本數稍大後，排列數會快速爆增。這時可以從合法分派空間中**取後放回**抽出 `R` 個分派，判斷每次是否比觀察結果更極端：

<div class="article-equation">p̂MC = (1/R) Σᵣ Iᵣ</div>

其中 `Iᵣ` 只有 0 或 1。這個估計量對精確 p 值是無偏的，而且：

<div class="article-equation">Var(p̂MC) = p(1−p)/R ≤ 1/(4R)</div>

因此 Monte Carlo 標準差最多為 `1/(2√R)`。例如 `R = 10,000` 時，上界是 `0.005`。抽樣越多，數值越穩定；但它仍是近似，報告時應寫出抽樣次數、抽樣規則與隨機種子。

## 「合法分派」由實驗設計決定

FRT 不是把所有人的標籤任意打亂。重排方式必須重現原本的 assignment mechanism：

- **完全隨機化（CRE）**：固定處置組人數，只在符合人數限制的向量間重排。
- **Bernoulli 隨機化**：每個人依指定機率獨立分派；處置總人數不固定，不同向量也可能不是等機率。
- **區組隨機化**：先依基線特徵分區，再於各區內分派；分析時只能在區內洗牌，不能跨區交換。

例如 8 人依病情分成低、高兩區，每區各 4 人、固定 2 人處置與 2 人對照。若忽略區組，CRE 會有 `C(8,4)=70` 種分派；尊重區組後只有 `C(4,2)×C(4,2)=36` 種。用 70 種去分析一個只允許 36 種的實驗，就是在回答另一個沒有真正做過的研究。

## 作者延伸：運動、HRV 與 EEG 怎麼用？

> **以下是我的研究延伸，不是課堂原例。**

假設我要研究高強度間歇運動對 RMSSD 與 EEG alpha 功率的影響，而且已知基線心肺適能會強烈影響結果。我可以先依高、低心肺適能分區，再於區內把受試者隨機分到運動組或靜坐組。

分析時有三個提醒：

1. FRT 只能在各心肺適能區內重新分派標籤。
2. 不能把 RMSSD、alpha 功率、反應時間等指標都算完後，只報最小 p 值。
3. 若事前確實想同時捕捉平均位移、極端反應與整體分布差異，可預先定義 Combined FRT；若合法分派太多，再以 Monte Carlo 抽樣近似。

這個例子也提醒我：多指標不是問題，**沒有預先定義每個指標的角色與選擇規則**才是問題。

## 本週帶走的重點

1. 統計量要對應科學問題，沒有永遠最有力的單一統計量。
2. 看完資料再挑最小 p 值，會讓型一錯誤超出原先設定。
3. Combined FRT 把選擇規則納入虛無分布；Bonferroni 則用較保守的門檻控制多重性。
4. Monte Carlo FRT 是對精確隨機化 p 值的近似，必須報告抽樣設定。
5. 所有重排都要忠於原始指派機制；區組只能區內洗牌，不等機率設計也不能假裝等機率。

## 課程來源與延伸閱讀

- Chang, M.-C. (2026, October 20). *Choosing test statistics, randomization designs, and Monte Carlo Fisher randomization tests* [Course lecture and recordings]. National Central University.
- Chang, M.-C. (2026). *Beyond complete randomization* [Course slides]. National Central University.
- Chang, M.-C. (2026). *Choosing test statistics* [Course homework]. National Central University.
- Chang, M.-C. (2026). *More randomizations* [Course homework]. National Central University.
- Ding, P. (2024). *A first course in causal inference*. Chapman and Hall/CRC. [Author manuscript](https://arxiv.org/abs/2305.18793)

> 本文依 10 月 20 日三段課堂錄音、講義與作業整理，不是逐字稿。私人錄音與完整教材不公開；課堂已講內容、作業補充與作者延伸已分開標示。

<!-- PROFESSIONAL -->
# 貝氏因果推論學習筆記 06：Multiplicity、Combined FRT 與 Design-Respecting Monte Carlo Inference

[回到統計學習地圖](#/learning/statistics) · [上一篇](#/post/bayesian-causal-inference-week-05)

## 1. Test statistic 是科學問題的一部分

令 `T₁,…,Tₖ` 分別對 location shift、rank shift 或 empirical distribution difference 敏感。每一個 `Tⱼ` 即使在單獨使用時都有有效的 randomization p value，事後採用 `minⱼ pⱼ` 而仍以 `α` 為門檻，並不自動控制 family-wise error rate（FWER）。

在 `K` 個檢定彼此獨立的簡化情形：

<div class="article-equation">FWER = P(minⱼ pⱼ ≤ α) = 1 − (1 − α)ᴷ</div>

當 `K=4, α=.05` 時約為 `.185`。這不是相關檢定的一般精確式，而是說明 data-dependent selection 為何必須進入校正程序。

## 2. Combined Fisher randomization test

令 `Ω` 為原設計允許的 assignment space。對每個 `z∈Ω`，在 sharp null 下補齊 Science Table，計算所有候選統計量的 randomization p values，並定義：

<div class="article-equation">S(z) = min₁≤ⱼ≤K pⱼ(z)</div>

若觀察指派為 `Zobs`，則 `Sobs=S(Zobs)`，combined p value 為：

<div class="article-equation">pcombined = PZ′{S(Z′) ≤ Sobs | H₀ᶠ}</div>

因為越小的 `S` 越反對虛無假設，不等號方向是「小於等於」。關鍵不是只重排原始結果一次，而是對每一個合法 `Z′` 重現相同的多統計量選擇規則。

Combined FRT 的限制來自可填補性：若 `H₀ᶠ: Yᵢ(1)=Yᵢ(0), ∀i`，所有缺失潛在結果可被唯一補回；若只有 weak null `H₀ᴺ: τ=0`，不同個體效果可以正負抵銷，Science Table 無法唯一還原，不能直接使用上述 exact FRT。

## 3. Bonferroni：假設較少、通常較保守

Bonferroni 規則以 `α/K` 作為個別門檻：

<div class="article-equation">P(minⱼ pⱼ ≤ α/K) ≤ Σⱼ P(pⱼ ≤ α/K) ≤ α</div>

這是 union bound，不要求各檢定獨立，也不要求 sharp null 或完整 Science Table。代價是當各統計量高度相關時，界線可能鬆而使檢定較保守。課堂曾提到 Holm，但當時並未完整講解；因此本篇不把 Holm 的程序寫成 10 月 20 日已完成的課堂結論。

## 4. Monte Carlo approximation to the FRT

若 `|Ω|=M` 太大而無法窮舉，可依真正的 `P(Z=z)` 從 `Ω` 取後放回抽樣 `R` 次。定義：

<div class="article-equation">Iᵣ = 𝟙{T(Zᵣ,Y) ≥ Tobs}；p̂MC = R⁻¹ΣᵣIᵣ</div>

在獨立抽樣下：

<div class="article-equation">E(p̂MC)=p；Var(p̂MC)=p(1−p)/R≤1/(4R)</div>

故其 Monte Carlo standard error 上界為 `1/(2√R)`。這個誤差是計算近似帶來的額外不確定性，不等於原研究的 sampling uncertainty。實作時應記錄 `R`、隨機種子、tail definition、是否納入觀察指派，以及如何生成符合設計的 `Zᵣ`；不能從錯誤的分派空間抽很多次，再以大 `R` 補救。

## 5. 一般 assignment mechanism 下的 FRT

一般設計型 p 值可寫成：

<div class="article-equation">pFRT = Σz∈Ω P(Z=z) 𝟙{T(z,Y) ≥ Tobs}</div>

因此「合法向量有哪些」與「各向量機率多少」同樣重要。

### Completely randomized experiment

CRE 固定 `ΣᵢZᵢ=n₁`，所有符合限制的向量通常等機率。FRT 只能在這個固定處置人數的集合中重排。

### Bernoulli randomization

若 `Zᵢ independently ~ Bernoulli(eᵢ)`：

<div class="article-equation">P(Z=z)=Πᵢ eᵢᶻⁱ(1−eᵢ)¹⁻ᶻⁱ</div>

此時 `N₁` 本身隨機，甚至可能出現全處置或全對照。不同 `eᵢ` 使向量不等機率；FRT 必須依設計機率加權。作業補充的 Horvitz–Thompson estimator 為：

<div class="article-equation">τ̂HT=n⁻¹Σᵢ[ZᵢYᵢobs/eᵢ−(1−Zᵢ)Yᵢobs/(1−eᵢ)]</div>

HT 的正式名稱與完整推導來自作業補充；課堂錄音只說明需要依 `eᵢ` 調整，不能把完整推導誤寫成當日口頭授課內容。

### Blocked／stratified randomization

將樣本分成 `B` 個互不重疊區組，各區固定 `n₁b` 與 `n₀b`，則：

<div class="article-equation">Ω={z: Σᵢ∈b zᵢ=n₁b, b=1,…,B}</div>

在常見的區內等機率設計下：

<div class="article-equation">P(Z=z)=Πb C(nb,n₁b)⁻¹</div>

分析時只能在區內重排。講義另補充 rerandomization 與 matched-pairs designs；兩者同樣只能在原設計接受的受限集合中抽樣，但這些不是 10 月 20 日錄音的主要教學內容。

## 6. 課堂、講義與作業的界線

| 來源層級 | 本篇採用內容 |
| --- | --- |
| 10/20 課堂錄音 | 多統計量的偵測差異、事後挑最小 p 值、Combined FRT、Bonferroni、Bernoulli／blocking 直覺、Monte Carlo FRT 與 sharp／weak null 的界線 |
| 作業補充 | 三組玩具資料、四個 p 值範例、HT 名稱與公式、一般設計機率加權式 |
| Beyond CRE 講義 | stratified randomization 的正式設計表示，以及 rerandomization、matched pairs 等延伸定位 |
| 作者延伸 | 運動、HRV 與 EEG 的 blocked experiment 例子 |

這個區分很重要：私人錄音可以協助還原課堂脈絡，但公開文章不應把補充教材或作者自行設計的情境寫成教師當天說過的話。

## 7. 實作前的查核清單

1. 主要 estimand、outcome 與 test statistic 是否在看資料前定義？
2. 若有多個統計量，selection rule 是否一起進入虛無參考分布，或已採適當 multiplicity correction？
3. 研究的 null 是否足以填補 Science Table？若不是，是否誤用了 FRT？
4. Monte Carlo 抽樣是否來自真實 assignment mechanism？
5. Blocking、配對、固定處置人數與不等分派機率是否保留？
6. 是否報告 `R`、seed、tail rule 與 Monte Carlo error？
7. 是否將課堂內容、作業補充與作者延伸清楚區分？

## 8. 與 Bayesian causal inference 的銜接

本週仍以 design-based randomization inference 為主，而非 posterior computation。它先建立一個更基本的原則：資料分析規則必須包含研究者實際做過的選擇，而且 likelihood 或 posterior model 不能自動修復錯誤的 assignment space、事後挑選或未揭露的 multiplicity。後續進入 Bayesian causal model 時，仍須把 estimand、設計限制與模型選擇規則說清楚。

## 課程來源與延伸閱讀

- Chang, M.-C. (2026, October 20). *Choosing test statistics, randomization designs, and Monte Carlo Fisher randomization tests* [Course lecture and recordings]. National Central University.
- Chang, M.-C. (2026). *Beyond complete randomization* [Course slides]. National Central University.
- Chang, M.-C. (2026). *Choosing test statistics* [Course homework]. National Central University.
- Chang, M.-C. (2026). *More randomizations* [Course homework]. National Central University.
- Ding, P. (2024). *A first course in causal inference*. Chapman and Hall/CRC. [Author manuscript](https://arxiv.org/abs/2305.18793)

> <strong>範圍聲明：</strong>本文是個人課程學習紀錄，依 NotebookLM 中指定的 10 月 20 日錄音、講義與作業重新組織，不是逐字稿或正式課程教材。公式須配合原研究的 sharp null、assignment mechanism 與 estimand 使用。
