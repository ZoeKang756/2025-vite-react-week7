import pic1 from "/images/622706233_1495709359230857_4968142213626478764_n.jpg";
import carouselPic1 from "/images/photo-1612423284934-2850a4ea6b0f.jpg";
import carouselPic2 from "/images/photo-1441984904996-e0b6ba687e04.jpg";
import carouselPic3 from "/images/premium_photo-1701204056808-22fc818affec.jpg";
import FBVideoPlayer from "../../components/FBVideoPlayer";

import newPic3 from "/images/633423794_1512483214220138_8779339706135435643_n.jpg";
import newPic2 from "/images/641366428_1522727963195663_324696250829535432_n.jpg";
import newPic1 from "/images/635090669_1514084747393318_3546082590376449706_n.jpg";

function Home() {
  const url1 =
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1260580269469143%2F&show_text=false&width=267&t=0";

  const url2 =
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F920215287133291%2F&show_text=false&width=267&t=0";

  const url3 =
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2380489569120920%2F&show_text=false&width=267&t=0";

  const url4 =
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F759885076812126%2F&show_text=false&width=267&t=0";
  return (
    <>
      <div id="homeCarouselRide" className="carousel slide" data-bs-ride="true">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={carouselPic1} className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={carouselPic2} className="d-block w-100" alt="..." />
          </div>
          <div className="carousel-item">
            <img src={carouselPic3} className="d-block w-100" alt="..." />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarouselRide"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarouselRide"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      <div
        className="my-2 rounded-top py-1"
        style={{ backgroundColor: "#bfb3c2" }}
      >
        <h1 className="fs-5 pt-2 ps-1 text-start text-white">
          <i className="bi bi-balloon-heart me-2"></i>最新消息
        </h1>
        <div>
          <div
            id="carouselExampleIndicators"
            class="carousel slide"
            data-bs-ride="carousel"
          >
            <div class="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="0"
                class="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div
              className="carousel-inner"
              style={{ backgroundColor: "#d8d0da", color: "#4a484b" }}
            >
              <div className="carousel-item active">
                <div className="d-flex flex-wrap justify-content-center container-fluid">
                  <div class="row">
                    <div class="col-lg-6 col-sm-12">
                      <img
                        src={newPic3}
                        className="d-block float-end"
                        style={{
                          width: "100%",
                          objectFit: "contain",
                        }}
                        alt="..."
                      />
                    </div>
                    <div class="col-lg-6 col-sm-12">
                      <div
                        className="p-3 h-100"
                        style={{ backgroundColor: "#fbf4fc" }}
                      >
                        <h1 className="fs-4">🧧新春休假公告🧧</h1>
                        <p>
                          明天2/15還有營業喔，年前最後一個營業日 也是最後出貨日
                        </p>
                        <p>年前想衝一波的姊妹一定要來👍👍</p>
                        <p>2/22初六開始正常營業 衷心感謝一年來的支持跟照顧！</p>
                        <p>
                          先預祝姐妹們穿得漂亮，心情好好！
                          新春愉快！怎麼吃都不胖🤣
                        </p>

                        <p className="text-secondary align-right">
                          2026-02-15 04:00:00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="d-flex flex-wrap justify-content-between container-fluid">
                  <div class="row">
                    <div class="col-lg-6 col-sm-12">
                      <img
                        src={newPic2}
                        className="d-block float-end"
                        style={{
                          width: "100%",
                          objectFit: "contain",
                        }}
                        alt="..."
                      />
                    </div>
                    <div class="col-lg-6 col-sm-12">
                      <div
                        className="p-3  h-100"
                        style={{ backgroundColor: "#fbf4fc" }}
                      >
                        <h1 className="fs-4">🧧 Inod 換季出清限時登場！🧧</h1>

                        <p>都只有一件，別人先選走就沒有囉</p>

                        <p>任選 2 件 7 折、 3 件直接 6 折帶回家 ✨</p>

                        <p>
                          把喜歡的版型、舒服的質感一次收藏，
                          用更甜的價格，迎接新的季節。 數量有限，錯過真的會心痛
                          💛
                        </p>

                        <p>線上姐妹這裡看喔👇👇👇👇</p>
                        <p>
                          Line社群：
                          <a href="https://l.facebook.com/l.php?u=https%3A%2F%2Fline.me%2Fti%2Fg2%2FEJ8uK7SDA0RfQ33lII2KIYISfMiz-UvKMLpwtw%3Futm_source%3Dinvitation%26utm_medium%3Dlink_copy%26utm_campaign%3Ddefault%26fbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBEyOVlhZXdweFJMWU5Mcm9Zb3NydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR5Mjft3l10F6X1C4p08KrNTPT4hC9jUjuAGPcpM20JTR1MazuDh4zgtI58JzA_aem_NXW0ct_4aLmQu118gLXDSg&h=AT5s_CVt-NJAtCHyDPRpJUCh1C2Ehg4_3yMjZctCforhJIp0Ogcw-ylcynAz_rMB0w4PEHFI57VdnvurvQ5bkraPP6tLLPHsuYwtTdYYwWnW5rY0uOuzgOhW_4-zDzHlFTMddPQ0MgiP74mD&__tn__=-UK*F&c[0]=AT62vlHx6LqyFvUzVjNJ23pLAXDTbILErzW16jzj3dx9Z-Yz8hxpHINa3oGtE-dqhwOiAIs21yExGssjKGFllL_bLUG5s_PUFZh1UUNH_EILGZxxc-qN1xaO6_rhgMyaeI-NAEmdkq0Ul5yMS37w_cD4_HO1Knt7RizboxykBeg05LQOGuKrgX2xXqLujTuE8BIQgEB4jihhBNPEabBuBDL82Q">
                            https://line.me/....../EJ8uK7SDA0RfQ33lII2KIYISfMiz......{" "}
                          </a>
                        </p>

                        <p className="text-secondary align-right">
                          2026-02-25 04:00:00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="d-flex flex-wrap justify-content-between container-fluid">
                  <div class="row">
                    <div class="col-lg-6 col-sm-12">
                      <img
                        src={newPic1}
                        className="d-block float-end"
                        style={{
                          width: "100%",
                          objectFit: "contain",
                        }}
                        alt="..."
                      />
                    </div>
                    <div class="col-lg-6 col-sm-12">
                      <div
                        className="p-3  h-100"
                        style={{ backgroundColor: "#fbf4fc" }}
                      >
                        <h1 className="fs-4">
                          🧧我們新增了LINE 官方＋LINE 社群囉！🧧
                        </h1>
                        <p>
                          喜歡 Inod 的妳，別再只是默默關注 🤍 加入我們的 LINE
                          官方＋LINE 社群，
                          第一時間收到新品資訊、穿搭分享與限定優惠。
                          社群裡還能一起聊天、看實穿照、 掌握不公開的小驚喜✨
                          把喜歡變成日常，把漂亮變成習慣。
                          點擊加入，和我們更靠近一點。 現在加入 Inod LINE 官方，
                          直接送你 $100 購物金 🤍✨
                          新品資訊搶先看、限時優惠不漏接，
                          還有不定時的小驚喜在等你。 Line官方連結：
                          https://lin.ee/SE9H3Jo Line社群：
                          https://line.me/....../EJ8uK7SDA0RfQ33lII2KIYISfMiz......{" "}
                        </p>

                        <p className="text-secondary align-right">
                          2026-02-15 04:00:00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button
              class="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="prev"
            >
              <span
                class="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button
              class="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="next"
            >
              <span
                class="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
      <div>
        <div
          className="d-flex justify-content-between py-1 align-items-center"
          style={{ backgroundColor: "#bfb3c2", color: "#785571" }}
        >
          <h1 className="fs-5 pt-2 ps-1 text-start text-white">
            <i className="bi bi-balloon-fill"></i>限時優惠活動
          </h1>
          <div className="fw-bold text-white pe-1">
            更多活動 <i className="bi bi-chevron-double-right"></i>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between">
          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div style={{ height: "25rem" }}>
              <img
                src={pic1}
                className="card-img-top object-fit-cover"
                style={{ borderRadius: "0px", height: "25rem" }}
                alt="..."
              />
            </div>

            <div className="card-body">
              <h5 className="card-title">秋冬外套節</h5>
              <p className="card-text text-secondary">
                📣只有3天📣1/28、29、30 任選活動區「自選品大衣」
                全單商品不限金額,每滿3000現折300，超划算機會難得喔！
              </p>
              <a href="#" className="btn mybtn">
                <i className="bi bi-yelp"></i> Go somewhere
              </a>
            </div>
          </div>
          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div style={{}}>
              <img
                src="https://images.unsplash.com/photo-1554568218-0f1715e72254?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGNsb3RoZXN8ZW58MHx8MHx8fDA%3D"
                className="card-img-top object-fit-cover"
                style={{ borderRadius: "0px", height: "25rem" }}
                alt="..."
              />
            </div>

            <div className="card-body">
              <h5 className="card-title">春夏新款</h5>
              <p className="card-text text-secondary">
                限時優惠85折，現貨有限，喜歡要快點帶回家喔!慢來就沒有了
              </p>
              <a href="#" className="btn mybtn">
                <i className="bi bi-yelp"></i> Go somewhere
              </a>
            </div>
          </div>
          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div>
              <img
                src="https://plus.unsplash.com/premium_photo-1714226832298-086095850f93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODF8fGNsb3RoZXN8ZW58MHx8MHx8fDA%3D"
                className="card-img-top object-fit-cover"
                style={{
                  height: "25rem",
                  borderRadius: "0px",
                }}
                alt="..."
              />
            </div>

            <div className="card-body">
              <h5 className="card-title">日本連線快閃</h5>
              <p className="card-text text-secondary">
                限時優惠85折，現貨有限，喜歡要快點帶回家喔!慢來就沒有了
              </p>
              <a href="#" className="btn mybtn">
                <i className="bi bi-yelp"></i> Go somewhere
              </a>
            </div>
          </div>

          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div>
              <img
                src="https://images.unsplash.com/photo-1630932245848-4850ae369ba4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQ4fHxjbG90aGVzfGVufDB8fDB8fHww"
                className="card-img-top object-fit-cover"
                style={{ borderRadius: "0px", height: "25rem" }}
                alt="..."
              />
            </div>

            <div className="card-body">
              <h5 className="card-title">秋冬現貨折扣</h5>
              <p className="card-text text-secondary">
                限時優惠85折，現貨有限，喜歡要快點帶回家喔!慢來就沒有了
              </p>
              <a href="#" className="btn mybtn">
                <i className="bi bi-yelp"></i> Go somewhere
              </a>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div
          className="d-flex justify-content-between py-1 align-items-center"
          style={{ backgroundColor: "#bfb3c2", color: "#785571" }}
        >
          <h1 className="fs-5 pt-2 ps-1 text-start text-white">
            <i className="bi bi-balloon-fill"></i>新品穿拍
          </h1>
          <div className="fw-bold text-white pe-1">
            更多影片 <i className="bi bi-chevron-double-right"></i>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between">
          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div style={{ height: "35rem", backgroundColor: "#d8d0da" }}>
              <FBVideoPlayer url={url1} />
            </div>

            <div className="card-body">
              <h5 className="card-title">秋冬外套節</h5>
            </div>
          </div>
          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div style={{ height: "35rem", backgroundColor: "#d8d0da" }}>
              <FBVideoPlayer url={url2} />
            </div>

            <div className="card-body">
              <h5 className="card-title">春夏新款</h5>
            </div>
          </div>
          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div style={{ height: "35rem", backgroundColor: "#d8d0da" }}>
              <FBVideoPlayer url={url3} />
            </div>

            <div className="card-body">
              <h5 className="card-title">日本連線快閃</h5>
            </div>
          </div>

          <div
            className="card mt-1 mb-5"
            style={{ width: "20rem", borderRadius: "0px" }}
          >
            <div style={{ height: "35rem", backgroundColor: "#d8d0da" }}>
              <FBVideoPlayer url={url4} />
            </div>

            <div className="card-body ">
              <h5 className="card-title">秋冬現貨折扣</h5>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div
          className="py-1"
          style={{ backgroundColor: "#bfb3c2", color: "#785571" }}
        >
          <h1 className="fs-5 pt-2 ps-1 text-start text-white">
            <i className="bi bi-balloon-heart"></i> 關於 Inod
          </h1>
        </div>
        <div
          className="text-start p-2 mb-3"
          style={{ color: "#958c98", border: "solid 1px #bfb3c2 " }}
        >
          <p>
            <i class="bi bi-geo-alt-fill"></i> 地址： 320
            新竹縣竹北市莊敬五街43號1樓{" "}
          </p>
          <p>
            <i class="bi bi-facebook"></i> <a href="#">Inod日本精品服飾</a>
          </p>
          <p>
            <i class="bi bi-telephone-fill"></i> 03-6681677{" "}
          </p>
          <p>
            <i class="bi bi-line"></i> ID：6681677
          </p>
          <p>
            Inod
            以日本女裝、台灣設計師款、韓國真皮鞋履，希望這些優質商品，能讓大家買得開心又安心❤️，在竹北喜來登飯店附近有實體店面，非常歡迎新竹地區朋友自取哦！
            <br />
            另有經營代購，利潤微薄，希望吸引「有禮貌、有氣質」喜歡優質商品的同好，「無禮無理」或「要求過高的朋友」麻煩去參加別的社團哦！哈哈（其他團主別打偶啊！）
          </p>
          <h3 className="fs-6">團購說明</h3>
          <p>
            請先加<a href="https://www.facebook.com/li.hui.mai.2025">李慧買</a>
            好友，才能入社哦！
            <i class="bi bi-people-fill"></i>
            <a href="https://www.facebook.com/groups/171949173180343">
              蜜柑太太 日本連線代購
            </a>
          </p>
          <p>
            購買方式： ☝️留言處+1
            <br />
            👌李慧買通知購買總額 👍小跑步或動動手指去匯款 ✋翹腳等著收貨
          </p>
          <p>
            ❤️要等多久？
            <br />
            現貨爲主+預購都有，預購商品結單後約7～20個工作天出貨！急用的客人千萬別+1喔！拜託
            <br />
            💙運費
            <br />
            <ul>
              <li>📍都80元，滿2000免運 </li>
              <li>📍7-11店到店純取貨(須先匯款) </li>
              <li>📍便利袋 </li>
              <li>📍面交:0。(地點:竹北喜來登附近實體店面）。</li>

              <li>
                📍郵局（僅提供尺寸過大商品，7-11店到店或便利袋都有尺寸限制～尺寸太大只有兩條路：郵局或面交
              </li>
            </ul>
            【缺貨處理】針對訂購的商品有缺貨情形，您可以自由選擇以下三種處理方式：
            <ol>
              <li>
                缺貨的商品我真的很需要也可以等待，請幫我保留訂單繼續追踨商品。
              </li>
              <li>缺貨商品金額轉為下次購物抵用金。</li>
              <li>缺貨商品金額直接匯退給水水</li>
            </ol>
          </p>
        </div>
      </div>
    </>
  );
}
export default Home;
