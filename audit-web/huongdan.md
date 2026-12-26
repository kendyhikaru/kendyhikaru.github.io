# Hướng dẫn đánh giá an toàn thông tin ứng dụng web

_Phương pháp, quy trình đánh giá ứng dụng web (Graybox), rà soát mã nguồn và hướng dẫn sử dụng công cụ. Cập nhật 12/2026._

## LỜI NÓI ĐẦU

Ứng dụng web và API hiện là thành phần cốt lõi của hầu hết hoạt động kinh doanh, dịch vụ công và quản trị nội bộ. Môi trường web được dùng rộng rãi vì tiện lợi, dễ truy cập và không đòi hỏi cài đặt phía người dùng, nhưng cũng vì vậy mà bề mặt tấn công luôn lớn.

Lỗ hổng bảo mật có thể xuất phát từ lỗi lập trình, cấu hình sai khi triển khai, thư viện bên thứ ba lỗi thời, hoặc quy trình vận hành thiếu kiểm soát. Các lỗi này có thể bị khai thác để đánh cắp dữ liệu, chiếm quyền điều khiển ứng dụng và máy chủ, gây gián đoạn và thiệt hại lớn cho tổ chức.

Vì vậy cần chủ động tìm lỗ hổng trước khi kẻ tấn công tìm thấy. Tài liệu trình bày phương pháp và quy trình đánh giá ứng dụng web, áp dụng cho ứng dụng sắp triển khai, đang triển khai và đang vận hành.

Nội dung tài liệu gồm:

- **Phần 1:** Giới thiệu.
- **Phần 2:** Đánh giá an toàn thông tin ứng dụng web theo phương pháp Graybox.
- **Phần 3:** Rà soát an toàn thông tin mã nguồn ứng dụng web.
- **Phần 4:** Hướng dẫn sử dụng công cụ.

## PHẦN 1: GIỚI THIỆU

### I. Tại sao cần đánh giá an toàn thông tin ứng dụng web

- Website và ứng dụng web ngày càng đa dạng: cổng thông tin, hệ thống thương mại điện tử, cổng API cho ứng dụng di động và đối tác. Đây là điểm tiếp xúc trực tiếp giữa tổ chức và Internet.
- Nhiều ứng dụng vẫn tồn tại lỗ hổng đã được biết đến từ lâu (ví dụ: SQL injection, XSS, phân quyền sai), cho thấy các lỗi cơ bản vẫn là nguyên nhân phổ biến nhất.

Mục tiêu của đánh giá:

- Phát hiện lỗ hổng bảo mật trong ứng dụng và API có nguy cơ bị khai thác.
- Xác minh mức độ khai thác thực tế của lỗ hổng bằng kiểm thử có kiểm soát.
- Lập báo cáo lỗ hổng kèm mức độ rủi ro và khuyến nghị khắc phục cụ thể.

### II. Phương pháp đánh giá ứng dụng web

Có ba phương pháp chính, khác nhau ở lượng thông tin người kiểm thử được cung cấp:

- **Black box:** Người kiểm thử không có thông tin nội bộ, chỉ biết địa chỉ ứng dụng. Đóng vai trò như kẻ tấn công từ bên ngoài. Ưu điểm là mô phỏng sát thực tế; nhược điểm là độ bao phủ thấp hơn vì không biết cấu trúc bên trong.
- **Gray box:** Người kiểm thử có thông tin một phần, thường là một tài khoản người dùng (có thể nhiều vai trò), tài liệu API, sơ đồ kiến trúc hoặc danh sách endpoint. Đây là phương pháp chính của tài liệu này vì cân bằng giữa độ bao phủ và chi phí.
- **White box:** Người kiểm thử có toàn quyền truy cập mã nguồn, cấu hình và tài liệu thiết kế. Phù hợp để tìm lỗi logic sâu và lỗi trong mã; đòi hỏi kỹ năng lập trình và thời gian lớn.

Với White box có hai hướng tiếp cận:

- **Thủ công:** Đọc mã nguồn trực tiếp, tập trung vào các luồng nhận dữ liệu đầu vào và các hàm nhạy cảm (truy vấn cơ sở dữ liệu, thực thi lệnh, xử lý file, tuần tự hóa).
- **Có hỗ trợ công cụ:** Dùng công cụ SAST để tìm mẫu lỗi, sau đó kiểm tra thủ công kết quả để loại bỏ cảnh báo giả.
- **Có hỗ trợ AI:** Dùng trợ lý AI đọc mã và suy luận ngữ cảnh để tự thực hiện các bước tìm điểm vào, trace luồng dữ liệu và dự đoán lỗi như một nhà phân tích; kết quả vẫn phải kiểm chứng thủ công (xem mục IV dưới đây và Phần 4, mục IV).

Lưu ý khi chọn phương pháp:

- Gray box và White box đạt độ bao phủ cao hơn Black box nhưng cần thông tin đầu vào và thời gian nhiều hơn.
- Không phải ứng dụng nào cũng có mã nguồn sẵn sàng cho người kiểm thử; khi đó Gray box là lựa chọn thực tế.
- Với API và ứng dụng một trang (SPA), cần bổ sung kiểm thử trực tiếp trên API, không chỉ qua giao diện.

### III. Quy trình đánh giá an toàn thông tin ứng dụng web

Quy trình gồm năm giai đoạn:

1. **Giai đoạn 1 – Phân tích thông tin, lập kế hoạch:** xác định phạm vi, thời gian, tài khoản kiểm thử, quy tắc (không gây gián đoạn dịch vụ, không dùng dữ liệu thật trái phép), đầu mối liên hệ và cửa sổ kiểm thử.
2. **Giai đoạn 2 – Thực hiện đánh giá:** gồm các bước:
   - Đánh giá an toàn thông tin mạng và kiến trúc ứng dụng.
   - Đánh giá máy chủ và cấu hình máy chủ web (phiên bản, header, TLS).
   - Đánh giá ứng dụng web theo phương pháp Gray box (Phần 2); rà soát mã nguồn nếu có yêu cầu (Phần 3).
   - Đánh giá API (nếu có) và các thành phần phụ thuộc bên thứ ba.
3. **Giai đoạn 3 – Lập báo cáo:** mô tả lỗ hổng, bằng chứng tái hiện, mức độ nghiêm trọng (ví dụ theo CVSS), và phương án khắc phục.
4. **Giai đoạn 4 – Bàn giao báo cáo:** trình bày kết quả với đơn vị chủ quản, thống nhất lịch khắc phục và hoàn thiện biên bản.
5. **Giai đoạn 5 – Kiểm tra kết quả khắc phục:** kiểm thử lại các lỗ hổng đã được báo cáo để xác nhận đã được xử lý.

Nguyên tắc chung: chỉ kiểm thử trên hệ thống đã được cấp phép bằng văn bản; ghi nhật ký mọi thao tác; tránh kiểm thử làm thay đổi hoặc xóa dữ liệu thật.

Tài liệu tập trung vào các biện pháp kỹ thuật ở giai đoạn 2, theo phương pháp Gray box và rà soát mã nguồn.

### IV. Sự thay đổi trong cách tìm lỗ hổng: từ công cụ truyền thống đến AI

Trong nhiều năm, việc tìm lỗ hổng dựa vào bốn nhóm phương pháp truyền thống:

- **Rà soát thủ công:** đọc mã và phân tích luồng dữ liệu trực tiếp. Hiểu sâu logic nghiệp vụ nhưng chậm, phụ thuộc kinh nghiệm người thực hiện và khó bao phủ mã nguồn lớn.
- **SAST (phân tích tĩnh):** khớp luật và mẫu lỗi trên mã nguồn (ví dụ Semgrep, CodeQL, SonarQube). Nhanh, chạy được trong CI, nhưng chỉ tìm được lỗi có mẫu nhận dạng đã được viết luật, cho nhiều cảnh báo sai và không hiểu ngữ cảnh nghiệp vụ.
- **DAST (quét động):** gửi payload vào ứng dụng đang chạy và quan sát phản hồi (ví dụ ZAP, Burp Scanner). Kiểm chứng được khả năng khai thác thật, nhưng chỉ thấy các đường đến được lúc chạy, không nhìn thấy mã và không phát hiện lỗi logic.
- **SCA (thành phần phụ thuộc):** đối chiếu phiên bản thư viện với cơ sở dữ liệu CVE (ví dụ Dependency-Check, Trivy). Chính xác với lỗi đã công bố, nhưng không thấy lỗi do tự viết mã.

Từ 2024–2025, mô hình ngôn ngữ lớn thế hệ mới được đưa vào vai "nhà phân tích" tự động (dạng agentic). Công cụ AI đọc mã nguồn, xây dựng ngữ cảnh về tài sản cần bảo vệ – điểm vào – biên tin cậy – control hiện có, tự trace luồng dữ liệu xuyên file và xuyên lớp, rồi xuất kết quả kèm bằng chứng (vị trí file:dòng, nguyên nhân gốc, đường khai thác dự đoán). Vì suy luận theo ngữ cảnh thay vì khớp mẫu, hướng này phát hiện thêm các lỗi không có luật SAST sẵn: thiếu kiểm tra phân quyền trên một route, logic xác thực sai, chuỗi injection nhiều bước, hàm lọc không triệt để. Mỗi finding kèm bằng chứng và đường tấn công nên khâu triage nhẹ hơn so với SAST; công cụ còn đề xuất được bản vá và tự kiểm tra hành vi hợp lệ sau vá.

So sánh các phương pháp tự động:

| Tiêu chí | SAST | DAST | SCA | AI đọc mã nguồn |
| --- | --- | --- | --- | --- |
| Cách phát hiện | Khớp luật/mẫu trên mã | Gửi payload, quan sát phản hồi | Đối chiếu phiên bản thư viện với CVE | Đọc mã, suy luận ngữ cảnh, trace luồng dữ liệu |
| Loại lỗi tìm được | Lỗi có mẫu nhận dạng | Lỗi khai thác được qua HTTP | Lỗi đã công bố trong phụ thuộc | Cả lỗi có mẫu lẫn lỗi logic, phân quyền, chuỗi injection không có luật |
| Cảnh báo sai | Nhiều | Trung bình | Thấp – trung bình | Thấp hơn, nhưng vẫn cần kiểm chứng |
| Điểm mù chính | Ngữ cảnh nghiệp vụ, logic | Mã nguồn; đường không đến được runtime | Lỗi do tự viết mã | Phụ thuộc chất lượng context; kết quả cần kiểm chứng |
| Chi phí vận hành | Thấp, chạy mỗi commit | Trung bình | Thấp | Cao hơn, chạy theo đợt review |

Vị trí trong quy trình và giới hạn cần lưu ý:

- AI **bổ sung**, không thay thế: SAST và SCA chạy nhanh, rẻ trong CI cho mỗi commit; DAST kiểm chứng khả năng khai thác lúc runtime; AI dùng cho các đợt rà soát sâu, review thay đổi quan trọng trước khi hợp nhất và audit định kỳ.
- Kết quả của AI kiểm chứng như mọi công cụ khác: xác minh bằng chứng trong source, đánh giá hàm lọc trên đường dữ liệu, kiểm thử động khi cần. Quét hoàn thành không đồng nghĩa coverage đầy đủ và không đồng nghĩa ứng dụng sạch.
- Chi phí: mỗi lần quét tiêu tốn tài nguyên tính toán lớn hơn SAST; cần phê duyệt phạm vi và ngân sách trước khi chạy.
- Phạm vi: chỉ quét mã nguồn được ủy quyền; tài liệu context cung cấp cho công cụ không mở rộng phạm vi ủy quyền.

Công cụ đại diện cho hướng này được hướng dẫn ở Phần 4, mục IV.

## PHẦN 2: ĐÁNH GIÁ AN TOÀN THÔNG TIN ỨNG DỤNG WEB GRAYBOX

### I. Khái niệm

#### 1. Giao thức HTTP

- HTTP (Hypertext Transfer Protocol) là giao thức thuộc lớp ứng dụng trong mô hình OSI, hoạt động mặc định trên cổng 80 (HTTP) và 443 (HTTPS, HTTP qua TLS).
- HTTP hoạt động theo mô hình request/response: client gửi request gồm phương thức, URI, header và body; server trả về response gồm mã trạng thái, header và body.
- Phiên bản đang dùng phổ biến: **HTTP/1.1** (văn bản), **HTTP/2** (nhị phân, ghép kênh nhiều luồng trên một kết nối) và **HTTP/3** (chạy trên QUIC/UDP). Khi kiểm thử, cần lưu ý công cụ có thể hiển thị khác nhau giữa các phiên bản; một số lỗi phân tích request (request smuggling) chỉ xuất hiện khi proxy và backend xử lý phiên bản khác nhau.

![Hình minh họa](assets/img/image001.jpg)

_Hình 1: Giao thức HTTP_

#### 2. HTTP Request

![Hình minh họa](assets/img/image002.jpg)

_Hình 2: Cấu trúc HTTP Request_

- Một HTTP request bắt đầu bằng **Request-Line**, theo sau là các header và phần body (nếu có).
- Ví dụ thông điệp văn bản (HTTP/1.1):

```http
GET /login HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Cookie: PHPSESSID=3l9hrft7npk8t5q36qv8gch3i3
Accept: text/html

```

- Request-Line gồm ba phần: **Method** (GET, POST, PUT, DELETE, ...), **URI** và **phiên bản HTTP**.
- Với HTTP/2 và HTTP/3, các trường này được mã hóa nhị phân dưới dạng pseudo-header (`:method`, `:path`, `:authority`) nhưng ý nghĩa tương đương.

#### 3. HTTP Response

- Response bắt đầu bằng **Status-Line** (phiên bản HTTP và mã trạng thái), tiếp theo là các header, một dòng trống và phần body.

![Hình minh họa](assets/img/image005.jpg)

_Hình 3: Cấu trúc HTTP Response_

- Ví dụ: `HTTP/1.1 200 OK` — 200 là mã trạng thái, OK là lý do.

![Hình minh họa](assets/img/image007.jpg)

_Hình 4: Mã trạng thái trả về của HTTP_

- Các mã cần chú ý khi kiểm thử: `401`/`403` (xác thực, phân quyền), `500` (lỗi phía server, có thể do dữ liệu đầu vào gây lỗi), `302`/`307` (chuyển hướng).
- Các header bảo mật nên kiểm tra: `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Set-Cookie` (với `Secure`, `HttpOnly`, `SameSite`), `Referrer-Policy`, `Cross-Origin-*`.

#### 4. URI – Uniform Resource Identifier

- URL (Uniform Resource Locator) là một dạng của URI. Ví dụ: `https://www.example.com/shop/item?id=1#reviews`.
- Các thành phần của URI:
  - **Scheme (protocol):** giao thức, ví dụ `https`.
  - **Userinfo (username:password):** thông tin chứng thực trong URL — không nên dùng; dễ bị ghi vào log.
  - **Host:** tên miền hoặc địa chỉ IP của máy chủ.
  - **Port:** cổng dịch vụ (có thể bỏ qua nếu là cổng mặc định).
  - **Path:** đường dẫn tài nguyên trên máy chủ.
  - **Query:** các tham số truy vấn, ví dụ `?id=1&lang=vi`.
  - **Fragment:** vị trí trong tài nguyên, không được gửi lên máy chủ.

![Hình minh họa](assets/img/image008.jpg)

_Hình 5: Thành phần của URI_

#### 5. Điểm vào ứng dụng

- **Điểm vào (input vector)** là bất kỳ nơi nào ứng dụng nhận dữ liệu từ người dùng hoặc hệ thống bên ngoài để xử lý, bao gồm:
  - Tham số trong URL (path, query string).
  - Tham số trong body: form, JSON, XML, multipart/form-data.
  - Giá trị header: Cookie, Authorization, Referer, User-Agent, X-Forwarded-For, các header tùy chỉnh.
  - Dữ liệu từ WebSocket, GraphQL query, tham số API.
  - Tên file và nội dung file upload.

![Hình minh họa](assets/img/image009.jpg)

_Hình 6: Điểm vào ứng dụng trong HTTP Request_

#### 6. Intercept proxy

- Intercept proxy là công cụ đứng giữa trình duyệt và ứng dụng để quan sát, sửa đổi và phát lại các request/response HTTP.
- Dùng để gửi các giá trị đã chỉnh sửa mà trình duyệt không cho phép nhập trực tiếp (ví dụ: tham số ẩn, header, JSON body).
- Các công cụ phổ biến: **Burp Suite** (Community và Professional), **OWASP ZAP**. Cả hai đều có chức năng chặn (intercept), lặp lại (Repeater) và fuzzing. Hướng dẫn cài đặt xem Phần 4.

![Hình minh họa](assets/img/image010.jpg)

_Hình 7: Giao diện Burp Suite_

### II. Phương pháp đánh giá an toàn thông tin ứng dụng web

Quy trình đánh giá gồm các bước:

1. Xây dựng cấu trúc site và danh mục thư mục.
2. Liệt kê tất cả điểm vào ứng dụng.
3. Xác định khả năng tấn công.
4. Kiểm tra khả năng mắc lỗi (thủ công).
5. Kiểm tra lại bằng công cụ tự động.

#### 1. Xây dựng cấu trúc site, thư mục

Mục tiêu: duyệt toàn bộ chức năng của ứng dụng qua intercept proxy và thu được sitemap.

Các bước:

- **Bước 1 – Phân loại:** chia ứng dụng thành hai phần: chức năng không cần đăng nhập và chức năng cần đăng nhập.
- **Bước 2 – Khám phá không cần đăng nhập:**
  - *Passive crawl:* cấu hình proxy để ghi lại toàn bộ request/response, sau đó duyệt ứng dụng như người dùng thông thường (liên kết, biểu mẫu, quy trình nhiều bước). Chú ý các API được gọi ngầm từ JavaScript.
  - *Active crawl (spider/crawler):* sau khi duyệt xong, chạy crawler để tìm thêm nội dung. Phải đặt phạm vi (scope) để tránh tác động không mong muốn: không crawl các URL đăng xuất, xóa dữ liệu, gửi email hàng loạt, hoặc tạo bản ghi rác (ví dụ: gửi comment tự động).
- **Bước 3 – Khám phá có đăng nhập:** chỉ dùng passive crawl. Đăng nhập bằng từng vai trò (người dùng thường, quản trị, ...) để xác định nội dung và chức năng tương ứng; so sánh sitemap giữa các vai trò.
- **Bước 4 – Tìm nội dung ẩn:** nếu được cấp tài khoản hệ thống (ví dụ tài khoản SSH/quản trị), đối chiếu với cấu trúc thư mục trên máy chủ để xác định file và thư mục không được liên kết trên giao diện. Truy cập các đường dẫn này qua proxy.
- **Bước 5 – Lưu kết quả:** lưu sitemap và toàn bộ request/response làm bằng chứng. Nên lưu trạng thái của công cụ (project file) để có thể tái hiện.

Lưu ý:

- Mọi thao tác duyệt phải đi qua proxy để có đầy đủ dữ liệu.
- Với ứng dụng một trang (SPA), cần đọc mã JavaScript (source map nếu có) hoặc theo dõi các lời gọi API để liệt kê endpoint.

#### 2. Xác định tất cả điểm vào ứng dụng

Phân tích sitemap và các request thu được để liệt kê điểm vào, đồng thời nhận diện cơ chế bảo mật:

- **Chức năng cốt lõi:** ứng dụng làm gì, mỗi chức năng tương tác với thành phần nào (cơ sở dữ liệu, hệ thống file, dịch vụ bên ngoài, email).
- **Cơ chế bảo mật:**
  - Đăng nhập dùng mật khẩu, token, SSO hay passkey? Có MFA không? Có captcha hoặc khóa tài khoản sau nhiều lần sai không?
  - Quản lý phiên: cookie hay token (JWT)? Có cấp phiên mới sau khi đăng nhập không? Thời hạn phiên, cờ `HttpOnly`, `Secure`, `SameSite`?
  - Đăng ký, quên mật khẩu: quy trình xác minh là gì, token đặt lại có hết hạn và dùng một lần không?
  - Phân quyền: kiểm soát theo vai trò (RBAC) hay theo đối tượng (ABAC, kiểm tra quyền trên từng bản ghi)?

Cập nhật thông tin vào bảng "Danh mục điểm vào ứng dụng" (biểu mẫu nội bộ BM.QTĐG.ATTT.03). Các điểm vào cần thu thập:

- Mọi URL có chuỗi truy vấn.
- Mọi tham số gửi qua URL.
- Mọi tham số trong body của POST/PUT/PATCH (form, JSON, XML, multipart).
- Mọi cookie.
- Mọi header mà ứng dụng xử lý: User-Agent, Referer, Accept-Language, Host, X-Forwarded-For, Authorization và các header tùy chỉnh.
- Mọi tham số trong API (REST, GraphQL, WebSocket).

![Hình minh họa](assets/img/image011.jpg)

_Hình 8: Xác định điểm vào ứng dụng_

**URL và REST-style URL.** Các thành phần đứng trước query string thường là thư mục hoặc tên file, nhưng với REST-style URL chúng có thể là tham số:

- `https://shop.example.com/browse/electronics/iphone-15/` — `electronics` và `iphone-15` có thể là tham số tìm kiếm.
- `https://news.example.com/2026/11/29/bai-viet-moi/` — mỗi đoạn có thể là tham số đầu vào.

Các ứng dụng thường dùng `mod_rewrite` (Apache), URL rewrite (IIS) hoặc routing của framework để tạo URL kiểu này, nên cấu trúc URL không luôn phản ánh cấu trúc thư mục thật.

**Tham số không theo chuẩn `name=value`.** Một số ứng dụng dùng dấu phân tách khác, ví dụ:

```text
/dir/file;foo=bar&foo2=bar2
/dir/file?foo=bar$foo2=bar2
/dir/file/foo%3dbar%26foo2%3dbar2
/dir/file?data=%3cfoo%3ebar%3c%2ffoo%3e%3cfoo2%3ebar2%3c%2ffoo2%3e
```

Để xử lý, cần giải mã (URL decode, base64 decode) hoặc phân tách theo đúng quy tắc của ứng dụng. Ví dụ, chuỗi `%3cfoo%3ebar%3c%2ffoo%3e%3cfoo2%3ebar2%3c%2ffoo2%3e` sau khi URL decode là `<foo>bar</foo><foo2>bar2</foo2>` — gồm hai điểm vào (`foo` và `foo2`), và nếu nội dung là XML thì cần kiểm tra cả XML injection và XXE. Bỏ qua bước này sẽ bỏ sót nhiều lỗ hổng.

**Header.** Nhiều ứng dụng ghi log hoặc thay đổi hành vi theo header:

- `Referer` có thể được dùng để hiển thị nội dung hoặc ghi log.
- `User-Agent` có thể quyết định giao diện (di động hay máy tính) hoặc được hiển thị trong trang quản trị.
- Để kiểm tra một header có được ứng dụng xử lý hay không, thay đổi giá trị của nó trong proxy (Repeater) và quan sát phản hồi.

![Hình minh họa](assets/img/image012.jpg)

_Hình 9: Thay đổi User-Agent qua proxy_

Ví dụ bảng danh mục điểm vào (kết quả bước này):

| STT | URL | Phương thức | Mô tả | Đánh giá khả năng lỗi | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | https://app.example.com | Cookie | `session` | | |
| 2 | https://app.example.com | User-Agent | Header | | |
| 3 | https://app.example.com/login | GET | Trang đăng nhập | | |
| 4 | https://app.example.com/products?id=1 | GET | Điểm vào `id` | | |
| 5 | https://app.example.com/login | POST | Điểm vào `username`, `password` | | |

#### 3. Xác định khả năng tấn công

Với mỗi điểm vào, xác định lỗi có thể xảy ra dựa trên chức năng của nó. Bảng ánh xạ tham khảo:

| STT | Chức năng/Tương tác | Khả năng mắc lỗi |
| --- | --- | --- |
| 1 | Truy vấn cơ sở dữ liệu | SQL injection, NoSQL injection |
| 2 | Gọi lệnh hệ thống (ping, convert, xử lý ảnh) | OS command injection |
| 3 | Upload và download file | Path traversal, unrestricted file upload, stored XSS |
| 4 | Hiển thị dữ liệu người dùng nhập | XSS (reflected, stored, DOM-based) |
| 5 | Chuyển hướng động (redirect, callback, returnUrl) | Open redirect, SSRF |
| 6 | Đăng nhập, đăng ký, quên mật khẩu | Liệt kê người dùng, brute force, mật khẩu yếu, lỗ hổng reset token |
| 7 | Xác thực nhiều bước, SSO, OAuth | Bypass MFA, lỗi cấu hình OAuth/OIDC |
| 8 | Phiên đăng nhập | Session fixation, token đoán được, JWT không kiểm tra chữ ký |
| 9 | Chức năng thay đổi trạng thái (đổi mật khẩu, chuyển tiền, xóa) | CSRF |
| 10 | Truy cập tài nguyên theo ID | IDOR/BOLA (phân quyền ngang) |
| 11 | Chức năng quản trị | Leo thang đặc quyền (phân quyền dọc) |
| 12 | Gửi email, SMS | Lạm dụng để gửi spam, email/header injection |
| 13 | Thành phần bên thứ ba (thư viện, framework) | Lỗ hổng đã công bố (CVE), thư viện lỗi thời |
| 14 | Dữ liệu nhạy cảm truyền trên mạng | Thiếu TLS, cookie không `Secure` |
| 15 | Đầu vào là XML, YAML, dữ liệu tuần tự hóa | XXE, deserialization |

Với thành phần bên thứ ba, tra cứu lỗ hổng đã công bố theo đúng phiên bản bằng các nguồn chính thức: cơ sở dữ liệu CVE/NVD ([nvd.nist.gov](https://nvd.nist.gov)), GitHub Advisory Database, hoặc trang bảo mật của nhà cung cấp. Không dựa vào các trang đã ngừng cập nhật.

Ví dụ phân tích sitemap (ứng dụng mẫu):

- Thư mục `/auth` có chức năng đăng nhập: kiểm tra xác thực, quản lý phiên, kiểm soát truy cập.
- Trang tìm kiếm với tham số `q` hiển thị lại nội dung: kiểm tra XSS phản xạ và SQL injection.
- Trang `/orders/{id}`: kiểm tra IDOR bằng cách đổi `id` sang giá trị của người dùng khác.
- Trang `/admin` (chỉ thấy khi đăng nhập quản trị): kiểm tra xem người dùng thường có truy cập được không.
- Chức năng tải file lên: kiểm tra loại file, đường dẫn lưu, và có thể truy cập trực tiếp không.

Kết quả: cập nhật các lỗi dự đoán vào cột "Đánh giá khả năng lỗi" của bảng danh mục điểm vào.

#### 4. Kiểm tra khả năng mắc lỗi

Dựa trên các lỗi dự đoán, kiểm tra từng điểm vào. Nhóm lỗi chính:

- **Xác thực:** liệt kê người dùng, tấn công đoán mật khẩu, chính sách mật khẩu, MFA.
- **Quản lý phiên:** session fixation, session hijacking, CSRF, thời hạn phiên, đăng xuất có vô hiệu hóa phiên không.
- **Phân quyền và logic nghiệp vụ:** IDOR/BOLA, leo thang đặc quyền, bỏ qua quy trình nhiều bước, thao túng giá trị (giá, số lượng, trạng thái).
- **Mã hóa:** dữ liệu nhạy cảm truyền bằng HTTP, lưu bằng thuật toán yếu (MD5, SHA-1 không muối), cấu hình TLS yếu.
- **Kiểm tra đầu vào:** fuzzing để tìm injection, XSS, path traversal, SSRF, XXE, deserialization.
- **Cấu hình và thông tin rò rỉ:** thông báo lỗi chi tiết, file cấu hình, header lộ phiên bản, CORS quá rộng, thiếu security headers.

Phương pháp fuzzing (kiểm tra bằng cách gửi dữ liệu bất thường tới điểm vào và phân tích phản hồi) được áp dụng cho:

- **URI:** path, tên file, tên và giá trị tham số, ký tự phân tách.
- **Phương thức HTTP:** thử PUT, DELETE, PATCH, OPTIONS, TRACE trên các endpoint; kiểm tra xem máy chủ có chấp nhận phương thức không được tài liệu hóa không.
- **Header và cookie:** giá trị các header ứng dụng xử lý, cookie phiên.
- **Body:** JSON, XML, form-data; thay đổi kiểu dữ liệu (chuỗi thành số, mảng thành đối tượng).

Phân tích kết quả fuzzing dựa trên:

- **Mã trạng thái HTTP:** ví dụ `500` do lỗi xử lý, `401`/`403` khác biệt giữa các vai trò.
- **Thông báo lỗi:** stack trace, tên bảng, đường dẫn file.
- **Thay đổi độ dài hoặc thời gian phản hồi:** dấu hiệu của blind injection (ví dụ: thêm độ trễ có kiểm soát).
- **Kết nối bị ngắt hoặc dịch vụ ngừng:** cần ghi nhận và báo cáo ngay, vì đây là tác động đến dịch vụ.
- **Nhật ký (log) phía máy chủ:** nếu có quyền truy cập, đối chiếu để xác nhận.

Mỗi loại lỗi có vị trí fuzzing, payload và cách nhận diện khác nhau; chi tiết xem Mục III.

#### 5. Kiểm tra bằng công cụ tự động

Công cụ tự động giúp phát hiện các lỗi bị bỏ sót và bao phủ điểm vào lớn, nhưng có thể cho kết quả sai (false positive) và bỏ sót lỗi logic.

Nguyên tắc khi dùng công cụ quét động (DAST):

- Chỉ sử dụng khi được trưởng nhóm đánh giá và đơn vị chủ quản cho phép bằng văn bản.
- Thỏa thuận thời gian quét với đơn vị vận hành; chọn khung giờ tải thấp.
- Đặt phạm vi (scope) rõ ràng; loại trừ các chức năng ghi dữ liệu thật (đăng ký hàng loạt, gửi email, thanh toán, xóa dữ liệu) hoặc chỉ dùng môi trường kiểm thử.
- Giới hạn tốc độ quét (rate limit) để không làm sập dịch vụ.
- Người đánh giá phải theo dõi trực tiếp trong suốt quá trình quét.

Quy trình sau quét:

1. Phân tích kết quả: loại bỏ cảnh báo giả bằng cách tái hiện thủ công.
2. So sánh với danh mục điểm vào: nếu công cụ tìm thấy điểm vào mới, cập nhật danh mục và kiểm tra lại bằng tay.
3. Với lỗi mới mà kiểm tra thủ công không phát hiện, xác định điểm vào tương ứng, bổ sung vào danh mục và kiểm tra lại.
4. Cập nhật đầy đủ thông tin điểm vào và lỗi đã xác nhận vào các bảng báo cáo.

Công cụ cụ thể và hướng dẫn sử dụng xem Phần 4.

### III. Hướng dẫn kiểm tra khả năng mắc lỗi

Mục này hướng dẫn kiểm tra thủ công các lỗi thường gặp. Chỉ thực hiện trên hệ thống đã được cấp phép, trên môi trường kiểm thử hoặc trong khung giờ đã thỏa thuận. Không gửi payload làm thay đổi hoặc xóa dữ liệu thật; ưu tiên payload chỉ đọc hoặc payload có độ trễ có kiểm soát.

#### 1. Kiểm tra lỗi nhúng mã (Injection)

**Mô tả:** Lỗi nhúng mã xảy ra khi dữ liệu người dùng được ghép trực tiếp vào câu truy vấn hoặc lệnh hệ thống mà không được kiểm tra hoặc tham số hóa. Kẻ tấn công có thể đọc, sửa, xóa dữ liệu, bỏ qua xác thực, hoặc chiếm quyền máy chủ.

Lỗi nhúng mã phổ biến: SQL injection, NoSQL injection, OS command injection, LDAP injection, template injection (SSTI).

**a. SQL injection**

Quy trình:

1. Từ danh mục điểm vào, chọn các tham số có khả năng truy vấn cơ sở dữ liệu (ID, tìm kiếm, bộ lọc, sắp xếp).
2. Gửi ký tự gây lỗi (ví dụ dấu nháy đơn `'`) và quan sát: thông báo lỗi, mã HTTP `500`, thay đổi nội dung, độ dài hoặc thời gian phản hồi.
3. Nếu lỗi biến mất khi thêm cặp nháy (`''`) thì ký tự gây lỗi là do cú pháp SQL, có khả năng có lỗi injection.
4. Nếu không có thông báo lỗi, kiểm tra **Blind SQL injection**:
   - *Boolean-based:* so sánh hai điều kiện đúng và sai, ví dụ thêm `AND 1=1` và `AND 1=2` vào tham số. Nếu nội dung phản hồi khác nhau tương ứng, có khả năng mắc lỗi.
   - *Time-based:* dùng hàm trì hoãn của hệ quản trị cơ sở dữ liệu và đo thời gian phản hồi. So sánh với thời gian bình thường và lặp lại nhiều lần để loại trừ nhiễu mạng.

Ví dụ hàm trì hoãn (chỉ dùng trong kiểm thử được cấp phép):

| Hệ quản trị CSDL | Hàm trì hoãn ví dụ |
| --- | --- |
| MySQL / MariaDB | `SLEEP(5)` |
| PostgreSQL | `pg_sleep(5)` |
| Microsoft SQL Server | `WAITFOR DELAY '0:0:5'` |
| Oracle | `DBMS_SESSION.SLEEP(5)` (phiên bản 18c trở lên) hoặc `DBMS_LOCK.SLEEP(5)` |

Lưu ý: cần đối chiếu mã nguồn khi có thể để tránh kết luận sai (ví dụ phản hồi chậm do chính ứng dụng).

Khi đã xác nhận có lỗi, có thể dùng công cụ như **sqlmap** để đánh giá mức độ khai thác, nhưng chỉ chạy với phạm vi và tùy chọn đã được phê duyệt (ví dụ không dump bảng chứa dữ liệu cá nhân).

**b. OS command injection**

- Tại các điểm vào có chức năng gọi lệnh hệ thống (ping, nén file, chuyển đổi ảnh), chèn ký tự nối lệnh như `;`, `|`, `&&`, `||`, hoặc xuống dòng (`%0a`), kèm lệnh vô hại như `id` (Linux) hoặc `whoami` (Windows).
- Chọn lệnh theo hệ điều hành máy chủ (xác định bằng header `Server`, đường dẫn, hoặc thử cả hai).
- Nếu lệnh không trả về kết quả, dùng kỹ thuật trì hoãn có kiểm soát (ví dụ `sleep 5` hoặc `ping -n 5 127.0.0.1` trên Windows) và đo thời gian.
- Lặp lại với payload khác để loại trừ kết quả trùng ngẫu nhiên.

**c. Ví dụ phân tích mã (minh họa)**

Mã dễ bị tấn công (Java, nối chuỗi trực tiếp):

```java
String query = "SELECT * FROM accounts WHERE custID='" + request.getParameter("id") + "'";
```

Giá trị `id` là `' OR '1'='1` làm điều kiện luôn đúng và trả về toàn bộ tài khoản. Cách khắc phục đúng là dùng truy vấn tham số hóa:

```java
PreparedStatement ps = conn.prepareStatement("SELECT * FROM accounts WHERE custID = ?");
ps.setString(1, request.getParameter("id"));
```

**d. Ghi chú khi đánh giá**

- Phát hiện lỗi nhúng mã dễ hơn khi rà soát mã nguồn so với kiểm thử hộp đen, vì có thể thấy rõ ranh giới giữa dữ liệu và câu lệnh.
- Công cụ tự động có thể gợi ý điểm nghi ngờ nhưng không thể chắc chắn tấn công thành công; cần kiểm chứng bằng tay.

#### 2. Kiểm tra lỗi Cross-site scripting (XSS)

**Mô tả:** XSS xảy ra khi ứng dụng đưa dữ liệu do người dùng cung cấp vào trang web mà không mã hóa đúng ngữ cảnh. Mã script do kẻ tấn công chèn sẽ chạy trên trình duyệt của người dùng khác, từ đó có thể đánh cắp phiên, thực hiện thao tác thay mặt nạn nhân, hoặc thay đổi giao diện.

Các loại chính:

- **Reflected XSS:** dữ liệu gửi trong request được phản hồi ngay trong trang (ví dụ kết quả tìm kiếm).
- **Stored XSS:** dữ liệu được lưu trên máy chủ (bình luận, tên hiển thị, nội dung hồ sơ) rồi hiển thị cho người khác.
- **DOM-based XSS:** mã JavaScript phía client đọc dữ liệu không đáng tin (ví dụ `location.hash`, `postMessage`) và ghi vào DOM mà không kiểm tra.
- **HTTP header injection / response splitting:** dữ liệu được đưa vào header phản hồi; ký tự xuống dòng `%0d%0a` có thể chèn header mới.

Phương pháp:

1. **Xác định nơi dữ liệu xuất hiện lại.** Gửi một chuỗi đánh dấu duy nhất (ví dụ `xss7f3a`) vào từng điểm vào và tìm trong phản hồi. Ghi nhận vị trí: nội dung HTML, thuộc tính, JavaScript, URL, hay header.
2. **Xác định ngữ cảnh.** Mỗi ngữ cảnh cần cách thoát khác nhau:
   - Nội dung HTML: cần ký tự `<` `>`.
   - Giá trị thuộc tính: cần thoát dấu nháy kép hoặc đơn để thoát khỏi thuộc tính.
   - Bên trong thẻ `<script>` hoặc chuỗi JavaScript: cần thoát chuỗi.
   - URL (`href`, `src`): kiểm tra scheme `javascript:` và `data:`.
3. **Thử payload theo ngữ cảnh** và quan sát ứng dụng có lọc, mã hóa, hay loại bỏ không. Thử cả mã hóa thực thể HTML, mã hóa URL, và chữ hoa/thường lẫn lộn để kiểm tra bộ lọc.
4. **Kiểm tra lưu trữ (Stored XSS).** Với các chức năng lưu dữ liệu người dùng, gửi payload và kiểm tra hiển thị ở các trang khác, với tài khoản khác và ở giao diện quản trị.
5. **Kiểm tra DOM XSS.** Rà soát JavaScript phía client, theo dõi luồng dữ liệu từ nguồn (`location`, `document.referrer`, `postMessage`, `localStorage`) đến đích nguy hiểm (`innerHTML`, `eval`, `document.write`). Có thể dùng công cụ tự động cho nguồn và đích, rồi kiểm chứng bằng tay.
6. **Kiểm tra header injection.** Gửi `%0d%0a` trong tham số được đưa vào header (ví dụ `Location`, `Set-Cookie`). Nếu header mới xuất hiện trong phản hồi, ứng dụng có lỗi.

Ví dụ payload kiểm tra (chỉ dùng để xác nhận sự tồn tại của lỗi, không gây tác động):

| Mục đích | Payload minh họa |
| --- | --- |
| Xác nhận thực thi JavaScript cơ bản | `<script>alert(1)</script>` |
| Thoát thuộc tính | `" autofocus onfocus=alert(1) x="` |
| Thẻ sự kiện không cần `script` | `<img src=x onerror=alert(1)>` |
| Thử bộ lọc đơn giản | `<ScRiPt>alert(1)</ScRiPt>`, `<scr<script>ipt>alert(1)</script>` |
| URL có scheme nguy hiểm | `javascript:alert(1)` trong `href` hoặc `src` |

Ví dụ tình huống:

Mã sau đặt dữ liệu người dùng vào thuộc tính HTML mà không mã hóa:

```html
<input name="creditcard" type="text" value="${param.CC}">
```

Giá trị `CC` là `"><script>alert(document.domain)</script>` sẽ thoát khỏi thuộc tính và chạy mã. Cách khắc phục: mã hóa đầu ra theo ngữ cảnh (HTML attribute encoding) và áp dụng Content Security Policy.

**Đánh giá phòng vệ hiện đại:** ghi nhận sự có mặt và cấu hình của:

- **Content-Security-Policy:** kiểm tra có cấm `unsafe-inline` và `unsafe-eval` không; có giới hạn nguồn script không.
- **Trusted Types** (nếu ứng dụng dùng): giảm DOM XSS.
- **Cookie `HttpOnly`:** hạn chế việc đọc cookie phiên bằng JavaScript (không ngăn XSS, nhưng giảm tác động).
- Framework tự động mã hóa (React, Angular, Vue, Razor, Thymeleaf): kiểm tra các điểm dùng API bỏ qua mã hóa như `dangerouslySetInnerHTML`, `v-html`, `[innerHTML]`, `@Html.Raw`.

Công cụ tự động có thể phát hiện XSS, nhưng với các ứng dụng dùng nhiều JavaScript, Flash/Silverlight (đã ngừng hỗ trợ) hoặc Web Components, cần kết hợp rà soát mã nguồn và kiểm chứng bằng tay.

#### 3. Kiểm tra lỗ hổng CSRF

**Mô tả:** CSRF (Cross-Site Request Forgery) cho phép kẻ tấn công khiến trình duyệt của người dùng đã đăng nhập gửi một yêu cầu không mong muốn tới ứng dụng, ví dụ đổi email, chuyển tiền, thay đổi quyền. Cookie phiên được trình duyệt tự gửi kèm nên yêu cầu được xem là hợp lệ, nếu ứng dụng không có cơ chế xác minh nguồn gốc.

Phương pháp:

1. **Xác định các chức năng thay đổi trạng thái** (POST, PUT, DELETE, hoặc GET có tác dụng ghi): đổi mật khẩu, đổi email, thêm/xóa người dùng, chuyển tiền, đổi cấu hình.
2. **Kiểm tra token chống CSRF.** Với mỗi yêu cầu, xem có token ngẫu nhiên gắn với phiên không. Thử:
   - Xóa token khỏi yêu cầu: yêu cầu vẫn thành công?
   - Dùng token của tài khoản khác hoặc token cũ: yêu cầu vẫn thành công?
   - Đổi phương thức từ POST sang GET: chức năng vẫn chạy?
3. **Kiểm tra cookie `SameSite`.** Với trình duyệt hiện đại, `SameSite=Lax` (mặc định cho nhiều trình duyệt khi không khai báo) hạn chế gửi cookie trong yêu cầu liên site, nhưng không bảo vệ đầy đủ với mọi trường hợp (ví dụ yêu cầu top-level GET có tác dụng ghi, hoặc các site cùng site). Ghi nhận cấu hình và không coi `SameSite` là biện pháp duy nhất.
4. **Kiểm tra xác minh header:** `Origin` và `Referer` có được kiểm tra phía máy chủ không.
5. **Tạo trang kiểm thử CSRF** (HTML có biểu mẫu tự động gửi) trên máy kiểm thử, mở trong trình duyệt đã đăng nhập tài khoản kiểm thử, và xác nhận chức năng được thực hiện. Với yêu cầu GET, dùng thẻ `<img>` hoặc thẻ tương tự; với POST, dùng biểu mẫu ẩn và tự động gửi.

Ví dụ tình huống:

Ứng dụng chuyển tiền bằng GET và không có token:

```text
https://bank.example.com/transfer?amount=1500&destination=4673243243
```

Trang khác có thẻ `<img src="https://bank.example.com/transfer?amount=1500&destination=...">` sẽ làm trình duyệt gửi yêu cầu khi nạn nhân mở trang. Khắc phục: không dùng GET cho thao tác ghi; bắt buộc token CSRF hoặc xác minh `Origin`; áp dụng `SameSite`.

Lưu ý: nếu ứng dụng có lỗi XSS, kẻ tấn công có thể lấy token CSRF từ trang và gửi yêu cầu hợp lệ, nên cần kiểm tra cả hai lỗi cùng lúc.

#### 4. Kiểm tra các thao tác với file

**Mô tả:** Ứng dụng nhận tên file hoặc đường dẫn từ người dùng (tham số tải xuống, tải lên, include template). Nếu không kiểm tra và chuẩn hóa đường dẫn phía server, kẻ tấn công có thể đọc file ngoài phạm vi cho phép (path traversal), tải lên file độc hại và thực thi chúng.

Phương pháp:

1. **Path traversal / LFI.** Tìm điểm vào nhận tên file (ví dụ `?page=download.html`). Thử:
   - Thay bằng đường dẫn lên thư mục cha: `../../../../etc/passwd` (Linux) hoặc `..\..\..\..\windows\win.ini` (Windows).
   - Thử mã hóa: `%2e%2e%2f`, `..%252f` (mã hóa kép), `....//` (khi ứng dụng xóa `../` một lần).
   - Quan sát: nếu phản hồi chứa nội dung file hệ thống, có lỗi; nếu chỉ báo "không tìm thấy", kiểm tra thêm.
   - Trường hợp ứng dụng tự nối thêm phần mở rộng (ví dụ `include($page.".html")`), kỹ thuật null-byte (`%00`) từng được dùng để bỏ phần mở rộng. Kỹ thuật này đã bị vô hiệu hóa trong các phiên bản PHP hiện tại (từ 5.3.4) nhưng vẫn cần kiểm tra trên các hệ thống cũ.
2. **Đọc file cấu hình.** Nếu xác nhận được path traversal, kiểm tra các file cấu hình và log thường gặp theo công nghệ máy chủ (ví dụ `web.config`, `.env`, `application.properties`, `httpd.conf`). Chỉ đọc để xác nhận mức độ, không sao chép dữ liệu nhạy cảm ra ngoài.
3. **Upload file.** Kiểm tra:
   - Ứng dụng có kiểm tra phần mở rộng, `Content-Type` và nội dung thực tế (magic bytes) phía server không? Thử đổi phần mở rộng (`.php.jpg`, `.jsp;.jpg`, `.svg` chứa script).
   - Tên file có được đổi (UUID) và loại bỏ ký tự đường dẫn không?
   - File tải lên được lưu ở đâu? Có nằm trong thư mục web và có được thực thi không?
   - Có giới hạn kích thước và số lượng không?
   - Kiểm tra file ảnh được xử lý lại (re-encode) hay không, để tránh metadata và payload nhúng.
4. **Tải xuống (download).** Kiểm tra header `Content-Disposition` và `Content-Type` đúng để trình duyệt không hiểu nhầm file là HTML.

Các đường dẫn cấu hình thường gặp (chỉ dùng để xác định vị trí cần kiểm tra, không dùng để thử ngoài phạm vi):

| Máy chủ | Vị trí thường gặp |
| --- | --- |
| Apache HTTP Server (Linux) | `/etc/apache2/apache2.conf` (Debian/Ubuntu), `/etc/httpd/conf/httpd.conf` (RHEL/CentOS/Rocky), `/var/log/apache2/` hoặc `/var/log/httpd/` |
| Nginx | `/etc/nginx/nginx.conf`, `/etc/nginx/conf.d/`, `/var/log/nginx/` |
| Microsoft IIS | `%windir%\System32\inetsrv\config\applicationHost.config`, `web.config` trong thư mục ứng dụng |
| Ứng dụng (tổng quát) | `.env`, file cấu hình trong thư mục gốc hoặc thư mục ẩn, file sao lưu (`.bak`, `.old`, `~`) |

Ví dụ tình huống:

- Trang tải tài liệu dùng `getFile.aspx?name=report.pdf`. Gửi `name=..\..\web.config` và nhận được nội dung `web.config` là dấu hiệu path traversal.
- Trang tải ảnh đại diện chỉ kiểm tra đuôi `.jpg`. Tải lên file có nội dung mã phía server với tên `shell.php.jpg`; nếu máy chủ phân tích theo đuôi `.php` và có thể thực thi, đây là lỗi thực thi file tùy ý.

#### 5. Kiểm tra mã hóa dữ liệu nhạy cảm

**Mô tả:** Lỗi thường gặp: không mã hóa dữ liệu nhạy cảm khi lưu trữ hoặc truyền; dùng thuật toán yếu hoặc đã lỗi thời (MD5, SHA-1, DES, RC4); lưu mật khẩu bằng hàm băm nhanh không có muối (salt); khóa mã hóa lưu chung với dữ liệu; không luân chuyển khóa.

Phương pháp:

1. **Xác định dữ liệu nhạy cảm:** mật khẩu, token phiên, số thẻ, số định danh cá nhân, thông tin sức khỏe, khóa API.
2. **Kiểm tra truyền tải:** dữ liệu nhạy cảm có luôn đi qua HTTPS không? Có cookie thiếu cờ `Secure`? Có tài nguyên HTTP trên trang HTTPS (mixed content)? Xem mục IV Phần 4 để kiểm tra cấu hình TLS.
3. **Kiểm tra lưu trữ:**
   - Mật khẩu: phải được băm bằng hàm chuyên dụng cho mật khẩu (Argon2id, scrypt, bcrypt hoặc PBKDF2 với số vòng đủ lớn), có muối riêng cho từng người dùng. Không chấp nhận MD5, SHA-1, SHA-256 đơn thuần cho mật khẩu.
   - Dữ liệu cần giải mã: mã hóa đối xứng theo chuẩn (AES-GCM) với khóa không được lưu cùng dữ liệu; có cơ chế quay vòng khóa.
   - Nếu có quyền xem cơ sở dữ liệu (tài khoản kiểm thử được cấp), kiểm tra kiểu dữ liệu và định dạng băm của cột mật khẩu. Chỉ xem cấu trúc và định dạng, không sao chép dữ liệu thật.
4. **Kiểm tra rò rỉ:** dữ liệu nhạy cảm có xuất hiện trong URL, log, thông báo lỗi, bộ nhớ đệm trình duyệt (`Cache-Control`), hay mã nguồn phía client không?

Ví dụ tình huống: một cơ sở dữ liệu lưu mật khẩu băm bằng MD5 không có muối. Khi kẻ tấn công lấy được bảng này, có thể khôi phục phần lớn mật khẩu yếu chỉ trong thời gian ngắn bằng bảng tra cứu và tấn công từ điển, trong khi hàm băm chậm có muối làm việc đó tốn nhiều năm cho cùng tập mật khẩu.

#### 6. Kiểm tra phân quyền truy cập của người dùng

**Mô tả:** Lỗi phân quyền là nhóm lỗi có tác động lớn nhất trong thực tế (OWASP Top 10 xếp đầu danh sách, Broken Access Control). Thường gặp: kiểm tra quyền chỉ ở giao diện mà không kiểm tra ở API; chức năng quản trị không được bảo vệ; quyền được xác định theo tham số do client gửi lên.

Phân loại:

- **Phân quyền dọc (vertical):** người dùng có quyền thấp truy cập được chức năng của quyền cao (ví dụ người dùng thường vào trang quản trị).
- **Phân quyền ngang (horizontal):** người dùng cùng quyền truy cập được dữ liệu của người dùng khác (ví dụ xem đơn hàng của người khác).
- **IDOR / BOLA (Insecure Direct Object Reference / Broken Object Level Authorization):** thay đổi định danh đối tượng (ID trong URL, body, header) để truy cập đối tượng không thuộc về mình.

Phương pháp:

1. **Chuẩn bị ít nhất hai tài khoản** cùng quyền (A và B) và một tài khoản có quyền cao hơn (nếu có).
2. **Thu thập yêu cầu của tài khoản có quyền cao** (ví dụ thao tác quản trị), rồi gửi lại yêu cầu đó bằng tài khoản thấp hơn (dùng Repeater hoặc công cụ tương đương). Nếu thành công, có lỗi phân quyền dọc.
3. **Thử đổi ID:** với yêu cầu của A chứa ID của A, thay bằng ID của B. Nếu lấy được dữ liệu của B, có lỗi IDOR/BOLA. Thử cả ID tuần tự, UUID (nếu có rò rỉ UUID ở đâu đó), và ID trong body/JSON.
4. **Kiểm tra truy cập chưa xác thực:** gửi yêu cầu không có cookie/token; nếu vẫn trả dữ liệu, có lỗi.
5. **Tìm tham số quyết định quyền** trong yêu cầu: `role=user`, `isAdmin=false`, `access=read`, `edit=false`. Thử đổi giá trị. Đây là dạng **mass assignment** khi máy chủ nhận đối tượng từ client và lưu trực tiếp các trường không được phép.
6. **Kiểm tra API.** Với API (REST, GraphQL), áp dụng cùng quy trình cho từng endpoint và từng phương thức (GET, PUT, PATCH, DELETE). Với GraphQL, kiểm tra các truy vấn và mutation không được bảo vệ, và cơ chế introspection.
7. **Kiểm tra URL ẩn.** Đoán các đường dẫn quản trị (`/admin`, `/api/internal`, `/actuator`) và xem có bị chặn phía máy chủ không; không chỉ dựa vào việc liên kết bị ẩn trên giao diện.

Ví dụ tình huống:

- `GET /api/orders/1045` trả về đơn hàng của người dùng A. Khi đăng nhập bằng B và gửi `GET /api/orders/1045`, nếu vẫn trả đơn hàng của A thì có lỗi IDOR.
- `GET /app/getappInfo` yêu cầu đăng nhập. `GET /app/admin_getappInfo` cũng yêu cầu đăng nhập nhưng chỉ kiểm tra "đã đăng nhập" mà không kiểm tra quyền quản trị. Người dùng thường truy cập được là lỗ hổng phân quyền dọc.

#### 7. Kiểm tra liệt kê người dùng (User enumeration)

**Mô tả:** Ứng dụng phản hồi khác nhau giữa "tài khoản không tồn tại" và "sai mật khẩu", hoặc khác nhau về thời gian phản hồi, mã HTTP, chuyển hướng hay nội dung. Kẻ tấn công dùng điều này để xác định danh sách tài khoản hợp lệ trước khi tấn công mật khẩu.

Phương pháp:

- Kiểm tra các điểm vào có tên đăng nhập hoặc email: đăng nhập, đăng ký, quên mật khẩu, kiểm tra tên hiển thị, xác minh OTP.
- Với mỗi điểm, thử một tên hợp lệ và một tên không hợp lệ; so sánh: nội dung thông báo, mã HTTP, thời gian phản hồi (đo nhiều lần), header `Location`, cookie được đặt, và thay đổi trong giao diện.
- Kiểm tra các chức năng phụ có thể rò rỉ thông tin: tìm kiếm người dùng, đăng ký (thông báo "email đã tồn tại"), hồ sơ công khai.

Khắc phục tham khảo: thông báo chung ("thông tin đăng nhập không đúng"), thời gian phản hồi đồng đều, giới hạn tốc độ thử nhiều lần.

#### 8. Kiểm tra quản lý phiên (Session management)

**Mô tả:** Session fixation xảy ra khi ứng dụng không cấp phiên mới sau khi đăng nhập, cho phép kẻ tấn công đặt trước một phiên mà nạn nhân sẽ dùng để đăng nhập.

Phương pháp:

1. **Session fixation:** ghi lại giá trị cookie phiên trước khi đăng nhập, sau đó đăng nhập và so sánh. Nếu giá trị không đổi (hoặc phiên cũ vẫn hợp lệ sau đăng nhập), có lỗi.
2. **Đánh giá độ ngẫu nhiên:** thu thập nhiều giá trị phiên và kiểm tra có dự đoán được không (tăng dần, theo thời gian, theo định danh người dùng).
3. **Cờ cookie:** `Secure`, `HttpOnly`, `SameSite`, thời hạn (`Expires`/`Max-Age`), phạm vi (`Path`, `Domain`).
4. **Đăng xuất và hết hạn:** sau khi đăng xuất, phiên cũ có bị vô hiệu hóa phía máy chủ không? Thử dùng lại cookie cũ. Thời gian không hoạt động có dẫn đến hết hạn không?
5. **Token JWT (nếu có):** kiểm tra chữ ký có được xác minh không (thử thuật toán `none`, đổi thuật toán bất đối xứng sang đối xứng); kiểm tra `exp`, `aud`, `iss`; kiểm tra có lưu trữ token ở `localStorage` (dễ bị XSS đọc) hay cookie `HttpOnly`; kiểm tra có cơ chế thu hồi token không.
6. **Đăng nhập đồng thời và đổi mật khẩu:** sau khi đổi mật khẩu, các phiên khác có bị hủy không?

#### 9. Kiểm tra lỗi liên quan đến chuyển hướng (Open redirect)

**Mô tả:** Ứng dụng chuyển hướng người dùng đến địa chỉ lấy từ tham số (ví dụ `returnUrl`, `next`, `redirect`) mà không kiểm tra đích. Kẻ tấn công dùng liên kết của trang tin cậy để đưa người dùng đến trang lừa đảo. Lỗi này cũng có thể dùng để vượt qua cơ chế kiểm tra trong chuỗi xác thực (ví dụ OAuth redirect_uri) hoặc kết hợp với SSRF.

Phương pháp:

1. Tìm các tham số có giá trị là URL hoặc đường dẫn: `url`, `next`, `return`, `redirect`, `callback`, `target`, `continue`.
2. Thử: URL tuyệt đối ngoài domain (`https://example.org`), URL dạng `//example.org`, `\\example.org`, `https:example.org`, `example.org@trusted.com` (đối chiếu với cách trình duyệt và máy chủ phân tích), và URL có tên miền chứa tên miền tin cậy (`trusted.com.evil.net`).
3. Kiểm tra mã nguồn (nếu có) để xác định cơ chế kiểm tra: danh sách trắng (allowlist) đường dẫn tương đối là an toàn nhất.
4. Với OAuth/OIDC, kiểm tra `redirect_uri` có so khớp chính xác với danh sách đã đăng ký không.

Ví dụ tình huống: `https://www.example.com/redirect.jsp?url=evil.com` chuyển người dùng đến trang ngoài. Trong chuỗi xác thực, `boring.jsp?fwd=admin.jsp` có thể làm trang chuyển tiếp đến chức năng quản trị mà lẽ ra không được truy cập qua đường này.

#### 10. Kiểm tra chính sách mật khẩu và xác thực

**Mô tả:** Mật khẩu yếu, không có cơ chế chống thử nhiều lần và thiếu xác thực đa yếu tố làm tăng nguy cơ chiếm tài khoản.

Tham chiếu hiện hành: NIST SP 800-63B (Digital Identity Guidelines) và OWASP Authentication Cheat Sheet.

Phương pháp:

1. **Độ dài và ký tự.** Theo NIST, mật khẩu tối thiểu 8 ký tự, cho phép ít nhất 64 ký tự và mọi ký tự in được. Không bắt buộc đổi định kỳ và không bắt buộc quy tắc thành phần (chữ hoa, số, ký tự đặc biệt) trừ khi có lý do cụ thể. Kiểm tra các quy tắc này bằng cách thử mật khẩu có độ dài ngắn, chỉ có số, trùng tên đăng nhập.
2. **Mật khẩu bị rò rỉ.** Ứng dụng có kiểm tra mật khẩu với danh sách mật khẩu đã bị lộ (ví dụ dịch vụ kiểm tra theo tiền tố băm) không? Thử một mật khẩu nằm trong danh sách phổ biến.
3. **Giới hạn thử nhiều lần.** Thử đăng nhập sai liên tiếp để xem có khóa tài khoản tạm thời, tăng thời gian chờ, hoặc captcha không. Kiểm tra có giới hạn theo IP, theo tài khoản và có bị vượt qua bằng cách đổi header `X-Forwarded-For` không.
4. **Xác thực đa yếu tố (MFA).** Có bắt buộc MFA cho tài khoản quản trị và thao tác nhạy cảm không? Thử bỏ qua bước MFA bằng cách truy cập trực tiếp đến URL của bước sau. Kiểm tra mã OTP có giới hạn số lần và hết hạn không.
5. **Khôi phục mật khẩu.** Liên kết đặt lại có ngẫu nhiên, hết hạn, dùng một lần không? Có bị lộ trong header `Referer` khi trang tải tài nguyên bên ngoài không?
6. **Lưu trữ.** Xem mục 5 ở trên về cách băm mật khẩu.

Ghi chú: passkey và đăng nhập SSO là phương thức xác thực hiện đại; khi ứng dụng dùng các phương thức này, kiểm tra cấu hình và giao thức (OAuth 2.0/OIDC, SAML) thay vì chính sách mật khẩu.

#### 11. Kiểm tra API (REST, GraphQL)

**Mô tả:** Ứng dụng hiện đại thường tách giao diện và API. Nhiều lỗi nằm ở API vì giao diện chỉ che giấu chức năng, không kiểm soát quyền. Tham chiếu: OWASP API Security Top 10.

Phương pháp:

1. Thu thập danh sách endpoint từ tài liệu (OpenAPI/Swagger, GraphQL schema), từ mã JavaScript và từ traffic qua proxy.
2. Với mỗi endpoint: kiểm tra xác thực (có yêu cầu token không), phân quyền (mục 6), giới hạn dữ liệu trả về (có trả thừa trường nhạy cảm không), và giới hạn tốc độ (rate limit).
3. Kiểm tra phiên bản API cũ (`/v1/`, `/v2/`, `/internal/`) có còn hoạt động và thiếu kiểm soát không.
4. GraphQL: kiểm tra introspection có bật trong môi trường sản xuất không; kiểm tra độ sâu và độ phức tạp truy vấn có giới hạn không; kiểm tra truy vấn lồng gây tiêu tốn tài nguyên.
5. Kiểm tra kiểu dữ liệu: gửi mảng, đối tượng, số âm, số rất lớn, chuỗi rất dài ở các trường JSON.

#### 12. Kiểm tra SSRF (Server-Side Request Forgery)

**Mô tả:** Ứng dụng nhận URL từ người dùng rồi máy chủ gửi yêu cầu tới URL đó (tải ảnh từ URL, xem trước liên kết, webhook, nhập dữ liệu từ URL). Kẻ tấn công có thể buộc máy chủ truy cập dịch vụ nội bộ hoặc địa chỉ metadata của nền tảng đám mây.

Phương pháp:

1. Tìm các tính năng nhận URL: tải ảnh đại diện, nhập tệp từ liên kết, webhook, tích hợp bên thứ ba.
2. Chỉ dùng máy chủ kiểm thử được kiểm soát (ví dụ một địa chỉ có log truy cập) để xác nhận máy chủ có gửi yêu cầu ra ngoài không.
3. Kiểm tra chặn địa chỉ nội bộ: thử `localhost`, `127.0.0.1`, dải địa chỉ riêng (10.x, 172.16–31.x, 192.168.x), địa chỉ IPv6 loopback, và các biến thể mã hóa (số nguyên, thập lục phân).
4. Kiểm tra chuyển hướng: máy chủ có theo chuyển hướng (302) tới địa chỉ nội bộ không.
5. Với môi trường đám mây, kiểm tra endpoint metadata có được bảo vệ (yêu cầu token, IMDSv2 trên AWS) — chỉ xác nhận cấu hình, không lấy dữ liệu xác thực.

#### 13. Kiểm tra cấu hình, CORS và header bảo mật

- **CORS:** gửi yêu cầu với `Origin: https://evil.example` và xem `Access-Control-Allow-Origin` có phản chiếu lại origin không; có kết hợp `Access-Control-Allow-Credentials: true` không. Đây là cấu hình nguy hiểm.
- **Header bảo mật:** `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. Thiếu hoặc cấu hình yếu cần ghi nhận.
- **Thông tin rò rỉ:** header `Server`, `X-Powered-By` lộ phiên bản; trang lỗi chi tiết (stack trace); trang debug, actuator, phpinfo còn bật; file sao lưu và thư mục `.git` bị truy cập được.
- **Phương thức HTTP:** kiểm tra `OPTIONS`/`TRACE` và các phương thức không cần thiết.

#### 14. Kiểm tra giải tuần tự hóa và xử lý dữ liệu đầu vào có cấu trúc

- Với dữ liệu tuần tự hóa (Java serialization, PHP `unserialize`, .NET `BinaryFormatter`, YAML không an toàn), kiểm tra ứng dụng có giải tuần tự hóa dữ liệu từ client không. Đây là lỗi nghiêm trọng, có thể dẫn đến thực thi mã từ xa. Chỉ xác nhận bằng dấu hiệu không gây tác động (ví dụ thay đổi định dạng gây lỗi có kiểm soát, rà soát mã nguồn và thư viện đang dùng).
- Với XML, kiểm tra XXE (thực thể ngoài) và chèn DTD; tắt xử lý thực thể ngoài trong cấu hình trình phân tích là biện pháp khắc phục.
- Kiểm tra ngoại lệ không được xử lý đúng cách làm lộ hoặc bỏ qua kiểm tra bảo mật (ví dụ lỗi trong kiểm tra quyền khiến chức năng vẫn chạy).

#### 15. Kiểm tra thành phần bên thứ ba và thư viện lỗi thời

- Lập danh sách thư viện và phiên bản từ file quản lý phụ thuộc (`package.json`, `pom.xml`, `requirements.txt`, `composer.json`, `packages.config`) hoặc từ mã nguồn trang (tệp JavaScript có đánh dấu phiên bản).
- Đối chiếu với cơ sở dữ liệu lỗ hổng: NVD ([nvd.nist.gov](https://nvd.nist.gov)), GitHub Advisory Database, OSV (osv.dev).
- Ưu tiên các thành phần có lỗ hổng đã biết và đang được khai thác (KEV của CISA: [cisa.gov/known-exploited-vulnerabilities-catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)).
- Kiểm tra quy trình cập nhật và việc khóa phiên bản, cùng nguồn tải thư viện (registry chính thức, có kiểm tra toàn vẹn).

## PHẦN 3: KIỂM TRA AN TOÀN THÔNG TIN MÃ NGUỒN ỨNG DỤNG WEB

Một ứng dụng có thể có hàng trăm nghìn dòng mã, và thời gian rà soát thường giới hạn trong vài ngày. Vì vậy mục tiêu là tìm được nhiều lỗi có khả năng nhất trong thời gian đó, bằng cách tập trung vào các điểm vào và điểm cuối nguy hiểm, thay vì đọc toàn bộ mã.

### I. Khái niệm

#### 1. Điểm cuối ứng dụng (Sink)

Điểm cuối là vị trí trong mã mà ứng dụng tương tác với hệ thống bên ngoài thông qua một API có thể bị lạm dụng. Các loại tương tác chính:

- **Hệ thống file:** đọc, ghi, xóa, đổi tên, include file.
- **Thực thi lệnh hệ điều hành:** gọi tiến trình con, shell.
- **Mạng:** gửi request HTTP ra ngoài, socket.
- **Cơ sở dữ liệu:** thực thi truy vấn SQL hoặc truy vấn NoSQL.
- **Thực thi mã động:** `eval`, tải class động, giải tuần tự hóa.
- **Chuyển hướng và xuất HTML:** redirect, ghi HTML/JavaScript ra trình duyệt.

Mỗi ngôn ngữ và framework có các API riêng cho từng loại.

#### 2. Trace

Trace là quá trình theo dõi dữ liệu từ điểm vào đến điểm cuối: dữ liệu được gán cho biến nào, đi qua hàm nào, có bị biến đổi hoặc lọc không. Một đường đi có thể rẽ nhánh (if/switch), đi qua nhiều file (include, import, dependency injection), hoặc đi qua nhiều lớp (controller → service → repository). Một điểm vào có thể dẫn đến nhiều điểm cuối và ngược lại.

![Lược đồ từ điểm vào đến điểm cuối](assets/img/image024.png)

_Hình 10: Lược đồ từ điểm vào (entry point) tới điểm cuối (sink)_

### II. Phương pháp đánh giá an toàn thông tin mã nguồn

Quy trình gồm bốn bước:

1. Tìm tất cả điểm vào của ứng dụng.
2. Trace từ mỗi điểm vào đến điểm cuối; ghi nhận mọi hàm lọc (filter, sanitizer, validator) trên đường đi.
3. Dự đoán khả năng mắc lỗi dựa trên loại điểm cuối và mức độ lọc.
4. Kiểm tra lại khả năng mắc lỗi bằng kiểm thử động (Phần 2) hoặc bằng cách phân tích sâu hơn.

Có thể dùng công cụ phân tích tĩnh (SAST) như Semgrep, CodeQL hoặc SonarQube để tự động hóa bước 1 và một phần bước 2–3, sau đó kiểm chứng thủ công kết quả. Công cụ phân tích tĩnh cho nhiều cảnh báo sai; không nên coi kết quả công cụ là kết luận cuối cùng.

Gần đây xuất hiện thêm hướng hỗ trợ bằng AI: trợ lý dạng agentic đọc toàn bộ mã nguồn, tự xác định điểm vào theo framework (bước 1), trace luồng dữ liệu xuyên file và xuyên lớp có ghi nhận hàm lọc (bước 2), dự đoán lỗi theo loại điểm cuối và mức độ lọc (bước 3), và xuất kết quả kèm bằng chứng file:dòng cùng nguyên nhân gốc. Vì suy luận theo ngữ cảnh thay vì khớp mẫu, hướng này phát hiện thêm các lỗi không có luật SAST sẵn (thiếu kiểm tra phân quyền, logic xác thực sai, chuỗi injection nhiều bước). Kết quả của AI vẫn phải kiểm chứng theo đúng quy trình bốn bước ở trên; hướng dẫn công cụ ở Phần 4, mục IV.

#### 1. Tìm kiếm điểm vào ứng dụng

Điểm vào trong mã nguồn là nơi mã nhận dữ liệu từ người dùng hoặc từ hệ thống bên ngoài (request, header, cookie, file upload, message queue, webhook). Cách tìm phụ thuộc vào ngôn ngữ:

- Tìm kiếm mẫu (pattern search) theo API nhận dữ liệu của từng framework.
- Rà soát các lớp controller/route/handler: đây là nơi thường gom các điểm vào.
- Tìm dữ liệu đến từ nguồn khác: đọc file cấu hình do người dùng sửa, đọc biến môi trường, dữ liệu từ cơ sở dữ liệu do người dùng nhập trước đó (second-order injection).

Tài liệu này tập trung vào ba nhóm ngôn ngữ phổ biến: Java, ASP.NET (C#) và PHP. Danh sách API dưới đây là các API thường gặp, không phải danh sách đầy đủ; cần đối chiếu với phiên bản framework đang dùng.

**A. Java (Servlet / Jakarta EE)**

Ứng dụng Java nhận dữ liệu từ `HttpServletRequest` (`javax.servlet` ở các phiên bản cũ; `jakarta.servlet` từ Jakarta EE 9 trở lên). Với Spring MVC, dữ liệu thường đến qua annotation như `@RequestParam`, `@PathVariable`, `@RequestBody`, `@RequestHeader`, `@CookieValue`.

| API | Mô tả |
| --- | --- |
| `getParameter`, `getParameterValues`, `getParameterMap` | Tham số trong query string và form body |
| `getQueryString` | Toàn bộ query string |
| `getHeader`, `getHeaders`, `getHeaderNames` | HTTP header |
| `getRequestURI`, `getRequestURL` | Đường dẫn và URL đầy đủ |
| `getCookies` | Cookie |
| `getInputStream`, `getReader` | Body dạng thô; thường dùng cho JSON/XML |
| `getRemoteUser`, `getUserPrincipal` | Thông tin người dùng đã xác thực |

Dữ liệu trong session (`HttpSession.getAttribute`) cũng là điểm vào nếu session chứa dữ liệu do người dùng nhập.

**B. ASP.NET**

Với .NET Framework (System.Web), dữ liệu đến qua `System.Web.HttpRequest`. Với ASP.NET Core, dùng `HttpRequest` trong `Microsoft.AspNetCore.Http`, với các thuộc tính tương đương.

| API (.NET Framework) | API (ASP.NET Core) | Mô tả |
| --- | --- | --- |
| `Params`, `Item` | `Request.Query`, `Request.Form`, `Request.RouteValues` | Tham số tổng hợp |
| `Form` | `Request.Form` | Dữ liệu form |
| `QueryString` | `Request.Query` | Query string |
| `Headers` | `Request.Headers` | HTTP header |
| `Url`, `RawUrl` | `Request.Path`, `Request.QueryString` | URL |
| `UrlReferrer` | `Request.Headers["Referer"]` | Referer |
| `Cookies` | `Request.Cookies` | Cookie |
| `Files` | `Request.Form.Files` | File upload |
| `InputStream`, `BinaryRead` | `Request.Body` | Body dạng thô |
| `HttpMethod` | `Request.Method` | Phương thức HTTP |
| `UserAgent`, `UserLanguages` | `Request.Headers["User-Agent"]`, `Request.Headers["Accept-Language"]` | Header trình duyệt |

**C. PHP**

PHP đưa dữ liệu người dùng vào các siêu biến (superglobal):

| Biến | Mô tả |
| --- | --- |
| `$_GET` | Tham số query string. Ví dụ `search.php?query=foo` đọc bằng `$_GET['query']` |
| `$_POST` | Tham số trong body dạng form |
| `$_COOKIE` | Cookie |
| `$_REQUEST` | Gộp `$_GET`, `$_POST`, `$_COOKIE` (tránh dùng vì không rõ nguồn) |
| `$_FILES` | File upload |
| `$_SERVER['REQUEST_METHOD']`, `$_SERVER['QUERY_STRING']`, `$_SERVER['REQUEST_URI']` | Thông tin request |
| `$_SERVER['HTTP_*']` | HTTP header (ví dụ `HTTP_REFERER`, `HTTP_USER_AGENT`, `HTTP_HOST`) |
| `$_SERVER['PHP_SELF']` | Tên script đang chạy (có thể bị thao túng qua đường dẫn) |

Biến `$_SESSION` không phải điểm vào trực tiếp nhưng có thể chứa dữ liệu do người dùng gửi lên từ trước, và được dùng lại ở nơi khác:

```php
$_SESSION['MyName'] = $_GET['username'];   // lưu
echo "Welcome " . $_SESSION['MyName'];      // dùng lại, không được mã hóa
```

Các biến `$HTTP_GET_VARS`, `$HTTP_POST_VARS`, `$HTTP_SESSION_VARS` đã bị loại bỏ từ PHP 5.4 và không còn hoạt động trong các phiên bản hiện tại; chỉ cần kiểm tra nếu gặp mã cũ.

**Tìm điểm vào bằng công cụ**

- Tìm kiếm trong toàn bộ mã nguồn các mẫu: `$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE`, `$_SERVER`; với Java là `getParameter`, `getHeader`; với ASP.NET là `Request.`.
- Dùng IDE (VS Code, IntelliJ, Visual Studio, Eclipse) hoặc công cụ tìm kiếm như ripgrep/`grep`.
- Với SAST, dùng bộ luật tương ứng (ví dụ Semgrep registry có luật cho nhiều framework) để liệt kê nguồn dữ liệu (source).

Lưu ý:

- Một số kết quả nằm trong comment, mã không được gọi, hoặc chỉ là hiển thị đầu ra. Cần mở chi tiết để xác nhận từng điểm vào, rồi loại bỏ các kết quả không thực sự là điểm vào.
- Ghi kết quả vào bảng "Điểm vào ứng dụng trong mã nguồn" (biểu mẫu nội bộ BM06.QTĐG.ATTT.ĐVƯDMN).

#### 2. Trace từ điểm vào ứng dụng

Với mỗi điểm vào, trace biến đến khi gặp điểm cuối:

1. Xác định dòng và file chứa điểm vào, ví dụ `$user = $_GET['username'];` ở dòng 5 của `login.php`.
2. Tiếp tục trace biến `$user` đến nơi nó được dùng: `$qry = "SELECT * FROM users WHERE user='$user' AND password='$pass'";`.
3. Biến `$qry` được truyền vào `mysqli_query($conn, $qry)` — đây là điểm cuối (SQL).
4. Kiểm tra xem có nhánh rẽ nào làm thay đổi đường đi không.

Lưu ý khi trace:

- **Biến đi đến điểm cuối:** không dừng ngay. Cần kiểm tra xem biến có được dùng lại ở điểm vào hoặc điểm cuối khác không.
- **Rẽ nhánh (if/else, switch, match):** dữ liệu có thể đi theo nhiều nhánh; phải trace cả hai (hoặc tất cả) nhánh.
- **Gọi file khác (include, require, import, using):** phải mở file đó và tiếp tục trace.
- **Dependency injection và annotation:** với framework, dữ liệu có thể đi qua lớp service được tiêm; cần theo đúng đối tượng được tiêm.

Trace có thể làm thủ công (tìm kiếm theo tên biến) hoặc bán tự động bằng script tìm kiếm đơn giản hoặc công cụ taint analysis (Semgrep taint mode, CodeQL data flow).

Hàm lọc (sanitizer) trên đường đi cần được ghi lại:

```php
$user = mysqli_real_escape_string($conn, $_GET['username']);
```

Hàm này chỉ thoát ký tự cho ngữ cảnh chuỗi trong SQL; không bảo vệ khi giá trị đặt vào vị trí không có dấu nháy (ví dụ `ORDER BY`), và không phải biện pháp đúng bằng truy vấn tham số hóa. Khi gặp hàm lọc, cần ghi rõ: hàm gì, mục đích (chống lỗi nào), cách hoạt động, và có triệt để không.

Với mỗi điểm vào, cập nhật vào bảng "Điểm vào ứng dụng trong mã nguồn" (BM06): các điểm cuối (có thể là một, nhiều hoặc không có), hàm lọc đã dùng, và ghi chú nếu việc lọc chưa đầy đủ.

#### 3. Phân tích điểm cuối, dự đoán khả năng mắc lỗi

Dựa trên loại điểm cuối:

| Loại tương tác | Lỗi cần dự đoán |
| --- | --- |
| Hệ thống file | Path traversal, LFI/RFI, ghi file tùy ý, upload file độc hại |
| Cơ sở dữ liệu | SQL injection, NoSQL injection |
| Thực thi mã/lệnh | Command injection, code injection, deserialization |
| Chuyển hướng (redirect) | Open redirect |
| Mạng | SSRF |
| Xuất HTML/JavaScript | XSS |
| XML/YAML parser | XXE, billion laughs |

Nếu dữ liệu từ điểm vào đến điểm cuối mà không qua hàm lọc phù hợp với ngữ cảnh, điểm đó có khả năng mắc lỗi. Ghi kết quả dự đoán vào bảng BM06 (cột khả năng mắc lỗi).

#### 4. Kiểm tra khả năng mắc lỗi

Kiểm chứng dự đoán bằng một trong hai cách:

- **Kiểm thử động** (Phần 2): gửi payload vào điểm vào đã xác định, dùng thông tin từ mã nguồn để chọn payload đúng ngữ cảnh.
- **Phân tích sâu mã nguồn:** từ điểm vào đến điểm cuối, xác nhận không có hàm lọc hoặc hàm lọc không đủ.

Cách phân tích phụ thuộc ngôn ngữ, nhưng nguyên tắc chung là: nếu dữ liệu không đáng tin đi vào điểm cuối nguy hiểm mà không được tham số hóa, mã hóa theo ngữ cảnh, hoặc kiểm tra theo danh sách trắng, thì có lỗi.

##### 4.1. Cross-site scripting

Ví dụ: đưa dữ liệu người dùng vào HTML bằng cách nối chuỗi.

```csharp
// Mã dễ bị XSS (ASP.NET .NET Framework)
string link = "<a href=" + HttpUtility.UrlDecode(Request.QueryString["refURL"])
            + "&SiteID=" + SiteId + "&Path=" + HttpUtility.UrlEncode(Request.QueryString["Path"]) + "</a>";
objCell.InnerHtml = link;
```

Giá trị `refURL` được đưa trực tiếp vào thuộc tính `href` và `InnerHtml` mà không mã hóa, nên có thể chèn `javascript:` hoặc thẻ mới. Khắc phục: không nối HTML bằng chuỗi; dùng API tạo phần tử (`TextContent` thay cho `InnerHtml`), mã hóa theo ngữ cảnh, và kiểm tra URL bằng danh sách trắng.

Ví dụ thứ hai: dữ liệu người dùng đặt vào thẻ `<title>` mà không kiểm tra loại dữ liệu hoặc mã hóa. Lỗi này nhỏ nhưng vẫn cần ghi nhận nếu ngữ cảnh là HTML.

Phát hiện XSS bằng fuzzing rất hiệu quả: gửi chuỗi đánh dấu và kiểm tra xem nó có xuất hiện lại trong HTML không, từ đó xác định ngữ cảnh.

##### 4.2. SQL injection

Ví dụ: ghép điều kiện truy vấn bằng dữ liệu người dùng.

```csharp
// Mã dễ bị SQL injection
var sql = new StringBuilder("SELECT name, accno FROM TblCustomers WHERE " + sqlWhere);
if (Request.QueryString["CID"] != null && Request.QueryString["PageId"] == "2")
{
    sql.Append(" AND CustomerID = ");
    sql.Append(Request.QueryString["CID"]);   // không có dấu nháy, không tham số hóa
}
```

Khắc phục: dùng tham số hóa (`SqlCommand.Parameters.AddWithValue` hoặc tốt hơn là `Parameters.Add` với kiểu dữ liệu rõ ràng), hoặc dùng ORM với truy vấn tham số hóa. Với tên cột/bảng động, dùng danh sách trắng.

##### 4.3. Kiểm soát truy cập file (Path traversal)

Dấu hiệu: dữ liệu người dùng được nối vào đường dẫn file mà không chuẩn hóa và kiểm tra.

```csharp
// Mã dễ bị path traversal
public byte[] GetAttachment(HttpRequest request)
{
    using var fs = new FileStream(
        SpreadsheetPath + HttpUtility.UrlDecode(request.QueryString["AttachName"]),
        FileMode.Open, FileAccess.Read, FileShare.Read);
    var buffer = new byte[fs.Length];
    fs.Read(buffer, 0, (int)fs.Length);
    return buffer;
}
```

Tên file `..\..\web.config` sẽ thoát khỏi `SpreadsheetPath`. Khắc phục: lấy tên file cơ sở (`Path.GetFileName`), kết hợp với thư mục gốc, chuẩn hóa đường dẫn đầy đủ (`Path.GetFullPath`) và kiểm tra kết quả vẫn nằm trong thư mục cho phép. Hoặc dùng định danh do server cấp thay cho tên file.

##### 4.4. Chuyển hướng người dùng (Open redirect)

```csharp
// Mã dễ bị open redirect
private void HandleCancel()
{
    Response.Redirect(HttpUtility.UrlDecode(Request.QueryString["refURL"])
        + "&SiteCode=" + Request.QueryString["SiteCode"]
        + "&UserId=" + Request.QueryString["UserId"]);
}
```

Khắc phục: chỉ cho phép đường dẫn tương đối nội bộ (ví dụ kiểm tra `Url.IsLocalUrl`), hoặc danh sách trắng các đích được phép.

##### 4.5. OS command injection

```c
/* Mã dễ bị command injection (C, Unix) */
void send_mail(const char *message, const char *addr) {
    char cmd[4096];
    snprintf(cmd, sizeof cmd, "echo '%s' | sendmail %s", message, addr);
    system(cmd);
}
```

Khắc phục: không dùng shell; gọi trực tiếp chương trình với mảng tham số (`execve`, `posix_spawn`, `ProcessStartInfo` không dùng `UseShellExecute`), và kiểm tra đầu vào theo danh sách trắng.

Lưu ý khi đánh giá lọc:

- Nếu từ điểm vào đến điểm cuối không có hàm lọc và dữ liệu được đưa trực tiếp vào điểm cuối, có khả năng mắc lỗi.
- Nếu có hàm lọc, cần đánh giá hàm lọc đó có chặn đúng lỗi đang xét không. Một hàm lọc không triệt để vẫn làm ứng dụng mắc lỗi.
- Đánh giá độ triệt để của hàm lọc cần kiến thức về ngữ cảnh và thường cần trao đổi với đội phát triển.
- Kết hợp phân tích mã để hiểu luồng xử lý, sau đó dùng payload phù hợp để kiểm chứng bằng kiểm thử động (Phần 2).

Ví dụ thực tế về lọc không triệt để: ứng dụng thay chuỗi `<script>` bằng chuỗi rỗng đúng một lần. Payload `<scr<script>ipt>alert(1)</script>` sẽ tạo lại `<script>` sau khi lọc, nên lọc vẫn cho phép XSS. Khắc phục: lọc theo danh sách trắng hoặc mã hóa đầu ra, không lọc theo danh sách đen.

Ghi nhận lỗi mã nguồn vào bảng "Lỗi mã nguồn ứng dụng" (biểu mẫu nội bộ BM03.QTĐG.ATTT.Loi).

### III. Hướng dẫn dự đoán khả năng mắc lỗi theo ngôn ngữ

#### 1. Ngôn ngữ Java

**1.1. Kiểm soát truy cập file**

Lớp `java.io.File` và các lớp đọc/ghi file (`FileInputStream`, `FileOutputStream`, `FileReader`, `FileWriter`) nhận tên file từ chuỗi. Nếu dữ liệu người dùng được nối vào đường dẫn, có khả năng path traversal.

```java
String userInput = "..\\boot.ini";
FileInputStream fis = new FileInputStream("C:\\temp\\" + userInput);   // dễ bị path traversal
```

Khắc phục: dùng `Path.of(base).resolve(name).normalize()` và kiểm tra `startsWith(base)`, hoặc dùng `Files.newInputStream` với đường dẫn đã chuẩn hóa và danh sách trắng tên file.

**1.2. Truy cập cơ sở dữ liệu**

Các API thực thi SQL: `java.sql.Connection.createStatement`, `Statement.execute`, `Statement.executeQuery`, `Statement.executeUpdate`. Nếu chuỗi truy vấn chứa dữ liệu người dùng, có khả năng SQL injection.

```java
String username = "admin' or 1=1--";
Statement s = connection.createStatement();
s.executeQuery("SELECT * FROM users WHERE username = '" + username + "'");  // dễ bị SQL injection
```

Khắc phục: dùng `PreparedStatement` với `?`. Với JPA/Hibernate, tránh nối chuỗi trong JPQL/HQL; dùng tham số có tên hoặc Criteria API.

**1.3. Thực thi lệnh hệ điều hành**

API: `java.lang.Runtime.getRuntime().exec(...)`, `java.lang.ProcessBuilder`. Nếu người dùng kiểm soát toàn bộ chuỗi lệnh, có khả năng thực thi lệnh tùy ý. Khắc phục: dùng `ProcessBuilder` với mảng tham số, không qua shell, và kiểm tra tham số theo danh sách trắng.

**1.4. Chuyển hướng người dùng**

API: `HttpServletResponse.sendRedirect`, `setStatus` kết hợp `setHeader("Location", ...)`. Nếu giá trị đích do người dùng kiểm soát, có khả năng open redirect. Khắc phục: kiểm tra đích theo danh sách trắng hoặc chỉ cho phép đường dẫn tương đối.

**1.5. Giải tuần tự hóa (deserialization)**

API: `ObjectInputStream.readObject`, và các thư viện tuần tự hóa khác (XStream, Jackson với kiểu đa hình mặc định, SnakeYAML). Nếu dữ liệu từ người dùng được giải tuần tự hóa, có khả năng thực thi mã từ xa do chuỗi gadget trong classpath. Khắc phục: không giải tuần tự hóa dữ liệu không tin cậy; dùng định dạng dữ liệu đơn giản (JSON) với kiểu rõ ràng; cập nhật thư viện.

#### 2. Ngôn ngữ ASP.NET

**2.1. Kiểm soát truy cập file**

Lớp chính là `System.IO.File` (và các phương thức nhận đường dẫn như `File.ReadAllText`, `File.Open`), cùng `FileStream`, `StreamReader`, `StreamWriter`. Nối dữ liệu người dùng vào đường dẫn có thể gây path traversal:

```csharp
string userInput = "..\\web.config";
using var fs = File.Open("C:\\temp\\" + userInput, FileMode.OpenOrCreate);   // dễ bị path traversal
```

Khắc phục: chuẩn hóa đường dẫn đầy đủ và kiểm tra thư mục gốc, như mục 4.3 Phần 3.

**2.2. Truy cập cơ sở dữ liệu**

Các lớp: `SqlCommand`, `SqlDataAdapter`, `OleDbCommand`, `OdbcCommand`, `SqlCeCommand`. Nếu chuỗi truy vấn chứa dữ liệu người dùng, có khả năng SQL injection. Khắc phục: `SqlParameter`. Với Entity Framework, tránh `FromSqlRaw` và `ExecuteSqlRaw` với nối chuỗi; dùng `FromSqlInterpolated` hoặc tham số.

**2.3. Thực thi mã động**

Trong ASP.NET Classic (VBScript), hàm `eval`, `Execute`, `ExecuteGlobal` thực thi chuỗi như mã. Đây là công nghệ đã lỗi thời; nếu gặp, cần đề xuất di chuyển. Trong .NET, cần kiểm tra `CSharpScript.EvaluateAsync`, `Assembly.Load` với dữ liệu người dùng, và `BinaryFormatter` (đã bị loại bỏ trong .NET 9 vì không an toàn).

**2.4. Thực thi lệnh hệ điều hành**

API: `System.Diagnostics.Process.Start`, `ProcessStartInfo`. Nếu tên tệp hoặc đối số do người dùng kiểm soát, có khả năng thực thi lệnh tùy ý:

```csharp
Process.Start(userInput);   // dễ bị command execution
```

Khắc phục: danh sách trắng chương trình được phép; truyền đối số qua `ArgumentList` (không nối chuỗi); đặt `UseShellExecute = false`.

**2.5. Chuyển hướng người dùng**

API: `HttpResponse.Redirect`, `Response.Status`, `Response.AddHeader`, `Server.Transfer` (không đổi URL trên trình duyệt, cần kiểm tra quyền khi chuyển đến trang nội bộ). Khắc phục: `Url.IsLocalUrl` trước khi redirect.

#### 3. Ngôn ngữ PHP

Lưu ý phiên bản: PHP 5.x và 7.x đầu đã hết hỗ trợ. Cần xác định phiên bản đang dùng; một số hàm bị loại bỏ (ví dụ `mysql_*` bị xóa từ PHP 7.0, `create_function` bị xóa từ PHP 8.0, `mssql_query` không còn trong các bản cài mặc định). Gặp các hàm này là dấu hiệu mã cũ cần được cập nhật.

**3.1. Kiểm soát truy cập file**

Các hàm đọc/ghi/xóa file nhận đường dẫn từ người dùng có khả năng path traversal hoặc SSRF nếu hỗ trợ URL wrapper:

- Đọc: `fopen`, `readfile`, `file`, `file_get_contents`, `fpassthru`, `parse_ini_file`, `gzopen`, `gzfile`, `readgzfile`.
- Ghi, đổi tên, xóa: `file_put_contents`, `copy`, `rename`, `unlink`, `rmdir`, `mkdir`.

Các lệnh include/require đưa dữ liệu vào thực thi mã:

- `include`, `include_once`, `require`, `require_once`.

Nếu tham số truyền vào include do người dùng kiểm soát, có khả năng LFI (đọc file) và RFI (thực thi file từ xa, nếu `allow_url_include` bật). Khắc phục: không dùng dữ liệu người dùng trong include; dùng danh sách trắng ánh xạ từ khóa sang file; tắt `allow_url_include` và `allow_url_fopen` nếu không cần.

Lưu ý về kỹ thuật null-byte (`%00`): đã không còn hoạt động từ PHP 5.3.4 nhưng vẫn có thể gặp trong mã cũ hoặc môi trường chưa cập nhật.

**3.2. Truy cập cơ sở dữ liệu**

Các hàm hiện đại: `mysqli_query`, `PDO::query`, `PDO::exec`, `pg_query`. Các hàm `mysql_*` đã bị loại bỏ. Nếu chuỗi truy vấn chứa dữ liệu người dùng, có khả năng SQL injection:

```php
$username = "admin' or 1=1--";
$sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";
$result = mysqli_query($link, $sql);   // dễ bị SQL injection
```

Khắc phục: `$pdo->prepare("SELECT * FROM users WHERE username = ? AND password_hash = ?")`. Hàm `mysqli_real_escape_string` không thay thế được tham số hóa.

**3.3. Thực thi mã động**

- `eval`, `assert` (với chuỗi), `create_function` (đã bị xóa từ PHP 8.0).
- Gọi hàm theo tên lấy từ người dùng: `call_user_func`, `call_user_func_array`, hoặc cú pháp biến hàm `$f()`.

Ví dụ:

```php
$func = $_GET['func'];
$func();   // dễ bị gọi hàm tùy ý
```

Khắc phục: ánh xạ tên hàm qua danh sách trắng; không dùng `eval` với dữ liệu người dùng.

**3.4. Thực thi lệnh hệ điều hành**

API: `exec`, `passthru`, `popen`, `proc_open`, `shell_exec`, `system`, và toán tử backtick. Nếu đối số do người dùng kiểm soát, có khả năng thực thi lệnh. Khắc phục: `escapeshellarg` chỉ là biện pháp hạn chế; ưu tiên tránh gọi shell và kiểm tra tham số theo danh sách trắng.

**3.5. Chuyển hướng người dùng**

API: `header('Location: ...')`, và `http_redirect` (extension pecl_http). Nếu đích do người dùng kiểm soát, có khả năng open redirect. Khắc phục: danh sách trắng đích hoặc chỉ cho phép đường dẫn nội bộ.

**3.6. Giải tuần tự hóa**

`unserialize()` với dữ liệu người dùng có thể dẫn đến thực thi mã thông qua magic method (`__wakeup`, `__destruct`). Khắc phục: dùng `json_decode`; nếu bắt buộc, dùng tham số `allowed_classes`.

## Phần 4: Hướng dẫn sử dụng công cụ

Phần này hướng dẫn các công cụ được dùng trong đánh giá. Các mục: I — Burp Suite (kiểm thử thủ công qua proxy); II — OWASP ZAP (quét động DAST); III — Semgrep và SonarQube (phân tích tĩnh SAST); IV — Codex Security (rà soát mã nguồn bằng AI); V — Dependency-Check và Trivy (SCA); VI — testssl.sh (TLS/HTTPS). Tên giao diện và vị trí menu thay đổi theo phiên bản; các bước dưới đây mô tả chức năng và trình tự, cần đối chiếu với phiên bản đang cài. Các phiên bản đã kiểm tra khi cập nhật tài liệu được ghi trong từng mục.

Nguyên tắc chung khi dùng bất kỳ công cụ nào:

- Chỉ quét hệ thống đã được phê duyệt bằng văn bản, trong phạm vi và khung giờ đã thỏa thuận.
- Dùng tài khoản kiểm thử riêng, không dùng tài khoản thật của người dùng.
- Lưu lại cấu hình, phạm vi, phiên bản công cụ và kết quả để tái hiện và báo cáo.
- Không để công cụ tự động chạy trên môi trường sản xuất nếu chưa được đơn vị vận hành đồng ý.

### I. Burp Suite

#### 1. Giới thiệu

Burp Suite (PortSwigger) là bộ công cụ để kiểm thử bảo mật ứng dụng web. Thành phần cốt lõi là **proxy**: đứng giữa trình duyệt và ứng dụng để ghi lại, chỉnh sửa và gửi lại các HTTP request/response.

Các thành phần chính:

- **Proxy:** chặn (intercept) và ghi lại traffic; xem lịch sử (HTTP history).
- **Target / Site map:** cấu trúc site thu được, và phạm vi (scope).
- **Repeater:** chỉnh sửa và gửi lại một request nhiều lần, dùng để kiểm tra thủ công.
- **Intruder:** gửi hàng loạt biến thể của request (fuzzing, brute force có giới hạn). Đầy đủ tính năng ở bản Professional.
- **Decoder:** mã hóa và giải mã (URL, Base64, HTML, hex, hash).
- **Comparer:** so sánh hai phản hồi để tìm khác biệt.
- **Sequencer:** phân tích độ ngẫu nhiên của token phiên.
- **Scanner và Crawl:** quét tự động (bản Professional).

Phiên bản: **Community** (miễn phí, có proxy, Repeater, Decoder, Comparer và một số tính năng giới hạn) và **Professional** (trả phí, có Scanner và Intruder đầy đủ). Bản đã kiểm tra khi cập nhật tài liệu: 2026.11.2 (xem trang phát hành của PortSwigger).

#### 2. Mục đích sử dụng

Burp Suite phù hợp cho kiểm thử thủ công (Phần 2): chặn và sửa request, thử các điểm vào, so sánh phản hồi và xác nhận lỗi. Công cụ tự động trong Burp chỉ nên là bước bổ sung.

#### 3. Cài đặt

- Yêu cầu: hệ điều hành Windows, macOS hoặc Linux. Bộ cài đặt đã đi kèm JRE cần thiết; không cần cài Java riêng.
- Tải bộ cài từ trang chính thức: https://portswigger.net/burp/releases . Chỉ tải từ nguồn chính thức và kiểm tra checksum nếu có.
- Với Community, cần tạo tài khoản PortSwigger để kích hoạt, theo hướng dẫn trên trang chính thức.

#### 4. Hướng dẫn sử dụng

**4.1. Cấu hình proxy để trình duyệt đi qua Burp**

1. Mở Burp, chọn một dự án mới (Temporary project hoặc project có tên).
2. Vào tab **Proxy → Proxy settings** (hoặc Options), kiểm tra listener mặc định `127.0.0.1:8080`.
3. Cấu hình trình duyệt để dùng proxy `127.0.0.1:8080` (hoặc dùng trình duyệt tích hợp của Burp để không phải cấu hình thủ công).
4. Cài chứng chỉ CA của Burp vào trình duyệt để xem được HTTPS: truy cập `http://burpsuite` qua proxy và tải chứng chỉ CA. Chỉ cài chứng chỉ vào trình duyệt dùng cho kiểm thử.

Lưu ý: không dùng trình duyệt đã cài chứng chỉ Burp để duyệt các trang không liên quan đến kiểm thử.

**4.2. Chặn và chỉnh sửa request**

- Vào **Proxy → Intercept** và bật Intercept. Khi trình duyệt gửi request, nó sẽ dừng lại để bạn xem.
- Với mỗi request, có thể: **Forward** (gửi tiếp), **Drop** (hủy), hoặc gửi sang Repeater, Decoder, Comparer.
- Tắt Intercept khi chỉ cần ghi lại traffic mà không chặn; traffic vẫn được ghi trong **HTTP history**.

**4.3. Sử dụng Repeater**

1. Chuột phải vào request trong HTTP history, chọn **Send to Repeater**.
2. Sửa tham số, header hoặc body, rồi **Send**.
3. So sánh phản hồi với lần trước. Đặt tên tab để theo dõi từng điểm vào.

Repeater là công cụ chính cho kiểm thử thủ công: đổi giá trị ID để thử IDOR, thêm dấu nháy để thử injection, sửa header `Origin`/`Referer` để thử CSRF và CORS.

**4.4. Sử dụng Decoder và Comparer**

- **Decoder:** dán chuỗi, chọn định dạng nguồn và đích (ví dụ URL decode rồi Base64 decode). Hữu ích khi ứng dụng mã hóa dữ liệu nhiều lớp.
- **Comparer:** gửi hai phản hồi (ví dụ đúng và sai) vào Comparer để so sánh từng byte hoặc từng từ. Dùng để phát hiện khác biệt về nội dung, độ dài, hoặc mã trạng thái trong các kiểm thử boolean-based và liệt kê người dùng.

**4.5. Phạm vi (scope)**

1. Vào **Target → Site map**, chuột phải vào host cần kiểm thử, chọn **Add to scope**.
2. Loại trừ các đường dẫn không muốn chạm đến (ví dụ đăng xuất, xóa dữ liệu): chuột phải, chọn **Remove from scope** hoặc thiết lập luật trong **Target → Scope**.
3. Bật tùy chọn chỉ ghi lại và xử lý trong scope để tránh lưu traffic không liên quan.

**4.6. Thu thập điểm vào từ site map**

1. Vào **Target → Site map**, chọn host cần đánh giá.
2. Duyệt danh sách request, bỏ qua request do công cụ tự sinh và request tài nguyên tĩnh (ảnh, font, CSS) nếu không cần.
3. Với mỗi request, xem chi tiết và ghi lại các điểm vào (xem Phần 2, mục 2) vào bảng danh mục.

**4.7. Lưu và khôi phục dự án**

- Lưu toàn bộ trạng thái: **File → Save project as** (bản Professional) hoặc dùng project file của bản Community khi tạo dự án ngay từ đầu.
- Mở lại: **File → Open project**, chọn file đã lưu.

Chỉ lưu project file trong thư mục có kiểm soát truy cập, vì file chứa cookie và token phiên.

**4.8. Quét tự động (bản Professional)**

- Dùng **Scanner** hoặc **Crawl and audit** trên phạm vi đã thiết lập. Đặt tốc độ quét thấp và thời gian phù hợp với đơn vị vận hành.
- Không chạy quét tự động trên chức năng ghi dữ liệu (đăng ký, gửi email, thanh toán).
- Kết quả cần được kiểm chứng bằng Repeater trước khi đưa vào báo cáo.

**Ảnh minh họa:** các ảnh chụp giao diện Burp cũ đã được gỡ bỏ vì không còn đúng với phiên bản hiện tại. Cần chụp lại trên phiên bản đang dùng trước khi phát hành (xem mục Kế hoạch cập nhật).

### II. OWASP ZAP (thay thế Acunetix)

#### 1. Giới thiệu

OWASP ZAP (Zed Attack Proxy) là công cụ mã nguồn mở, do OWASP quản lý, dùng để quét bảo mật động (DAST) và làm proxy kiểm thử. ZAP có thể dùng thay cho các công cụ quét thương mại như Acunetix trong đánh giá ứng dụng web.

Các chức năng chính: spider và AJAX spider, quét tự động (Active Scan), quét thụ động (Passive Scan) trên traffic, fuzzer, breakpoint, và API/ZAP scripting. Có giao diện đồ họa, dòng lệnh và chạy trong Docker, phù hợp tích hợp CI.

Phiên bản đã kiểm tra khi cập nhật tài liệu: 2.17.0 (xem [zaproxy.org](https://www.zaproxy.org/) để xác nhận bản mới nhất).

#### 2. Mục đích sử dụng

- Quét tự động có kiểm soát để phát hiện lỗi phổ biến (XSS, SQL injection, cấu hình sai header, lộ thông tin).
- Quét thụ động, không gửi payload, để thu thập cảnh báo khi duyệt ứng dụng bằng tay.
- Tích hợp vào quy trình kiểm thử định kỳ.

#### 3. Hướng dẫn sử dụng

**3.1. Cài đặt**

- Tải bộ cài từ trang chính thức, hoặc dùng Docker: `docker pull zaproxy/zap-stable:2.17.0` (kiểm tra thẻ phiên bản mới nhất trước khi dùng).
- Yêu cầu: Java theo khuyến nghị của bản phát hành (bộ cài đã đi kèm trên Windows/macOS).

**3.2. Thiết lập phạm vi**

1. Mở ZAP, tạo phiên mới (New Session) và đặt tên.
2. Trong **Sites**, thêm URL ứng dụng vào **Context** và định nghĩa phạm vi (include/exclude regex) để loại trừ đường dẫn đăng xuất và chức năng ghi dữ liệu.

**3.3. Cấu hình xác thực**

Nếu ứng dụng yêu cầu đăng nhập, tạo Context có authentication (form-based, script-based hoặc token), tạo user kiểm thử, và đánh dấu user đó để ZAP tự gửi phiên hợp lệ. Kiểm tra bằng cách xem trang sau đăng nhập trong cây site có xuất hiện không.

**3.4. Duyệt và thu thập**

- Dùng **Spider** cho nội dung HTML thông thường và **AJAX Spider** cho ứng dụng dùng JavaScript nhiều (SPA).
- Duyệt ứng dụng bằng trình duyệt tích hợp của ZAP hoặc trình duyệt đã cấu hình proxy `localhost:8080` để ZAP ghi lại traffic.

**3.5. Quét thụ động và quét chủ động**

- **Passive Scan** chạy tự động trên traffic đã thu thập; không gửi thêm request. Đây là bước an toàn để chạy đầu tiên.
- **Active Scan** gửi payload đến từng điểm vào trong phạm vi. Chỉ chạy trên môi trường được phép, với tốc độ phù hợp (giới hạn số luồng và độ trễ). Không chạy Active Scan trên chức năng ghi dữ liệu thật.

**3.6. Xem và xử lý cảnh báo**

- Mục **Alerts** liệt kê cảnh báo theo mức độ (High, Medium, Low, Informational). Mỗi cảnh báo có bằng chứng (request/response) và hướng khắc phục.
- Kiểm chứng từng cảnh báo bằng Repeater hoặc Requester; đánh dấu cảnh báo giả (False Positive) với lý do.

**3.7. Xuất báo cáo**

- **Report → Generate HTML report** (hoặc JSON/XML) để đưa kết quả vào báo cáo.
- Lưu session (`.session`) để tái sử dụng; session chứa cookie, nên lưu trong thư mục có kiểm soát.

**3.8. Chạy không giao diện (CI)**

ZAP có chế độ baseline (chỉ passive) và full scan trong Docker, phù hợp để tích hợp vào pipeline. Ví dụ quét baseline:

```powershell
docker run --rm -t zaproxy/zap-stable zap-baseline.py -t https://staging.example.com
```

Chỉ chạy trên môi trường staging hoặc môi trường được phép; thay tên miền cho phù hợp.

### III. Semgrep và SonarQube (thay thế Appcode Scan)

Appcode Scan là công cụ thương mại đã được gỡ khỏi tài liệu. Thay vào đó, dùng phân tích tĩnh (SAST) để hỗ trợ rà soát mã nguồn ở Phần 3.

#### 1. Semgrep

- **Giới thiệu:** công cụ phân tích tĩnh mã nguồn mở, dựa trên luật (rule) viết bằng YAML, hỗ trợ nhiều ngôn ngữ, có chế độ taint analysis để theo dõi dữ liệu từ nguồn đến đích.
- **Cài đặt:** `pip install semgrep` hoặc dùng Docker `semgrep/semgrep`.
- **Chạy:** dùng bộ luật từ registry, ví dụ:

```powershell
semgrep scan --config p/owasp-top-ten --config p/java --json -o semgrep-report.json .\src
```

Thay `p/owasp-top-ten`, `p/java` bằng bộ luật phù hợp với ngôn ngữ dự án. Luôn kiểm tra phiên bản bộ luật và ghi lại khi báo cáo.

- **Kết quả:** rà soát từng cảnh báo trong phạm vi Phần 3 (điểm vào, điểm cuối, hàm lọc). Đánh dấu cảnh báo giả và ghi lý do.

#### 2. SonarQube Community Build

- **Giới thiệu:** nền tảng chất lượng mã và bảo mật, có luật bảo mật cho nhiều ngôn ngữ. Bản Community phù hợp cho dự án nhỏ, nhưng một số tính năng phân tích sâu (taint analysis xuyên hàm) chỉ có ở bản trả phí.
- **Cài đặt:** chạy server bằng Docker, phân tích bằng `sonar-scanner`. Hướng dẫn chi tiết theo phiên bản trên trang chính thức của SonarSource.
- **Kết quả:** xem mục Security Hotspots và Vulnerabilities; mỗi mục cần được kiểm chứng trước khi đưa vào báo cáo.

Gợi ý: Semgrep tập trung vào bảo mật và chạy nhanh trong CI; SonarQube bổ sung chất lượng mã. Có thể dùng cả hai.

### IV. Codex Security (rà soát mã nguồn bằng AI)

Codex Security là công cụ rà soát an toàn thông tin mã nguồn dùng mô hình AI, do OpenAI cung cấp, có hai dạng dùng: dòng lệnh (`codex-security`) và tích hợp trong ứng dụng Codex. Khác với SAST dựa trên luật (mục III), công cụ đọc và suy luận ngữ cảnh mã như một nhà phân tích: tự tìm điểm vào, trace luồng dữ liệu, dự đoán lỗi và xuất kết quả kèm bằng chứng trong source. Phù hợp cho rà soát sâu theo đợt (bổ trợ cho SAST, xem Phần 1, mục IV), review thay đổi trước khi hợp nhất và đánh giá nhiều repository cùng lúc.

Bản kiểm tra khi cập nhật tài liệu (12/2026): gói `@openai/codex-security` chạy qua `npx`. Tên cờ và menu thay đổi theo phiên bản; output của `--help` trên máy đang dùng là nguồn chuẩn.

#### 1. Nguyên tắc vận hành

- Chỉ quét repository sở hữu hoặc được ủy quyền bằng văn bản; tài liệu context không mở rộng phạm vi ủy quyền.
- Các lệnh gọi mô hình (`scan`, `bulk-scan`, `patch`, `validate`, `scans rerun`) tiêu tốn tài nguyên tính toán; thống nhất ngân sách trước khi chạy. `--max-cost` chỉ là ước lượng, không phải trần chi tiêu.
- Không xóa, ghi đè hoặc sửa kết quả quét cũ; thư mục kết quả luôn đặt ngoài repository.
- Quét hoàn thành ≠ coverage đầy đủ ≠ ứng dụng sạch; ghi trạng thái quét và coverage riêng biệt.
- Không đưa thông tin xác thực, token, secret vào kết quả lưu trữ hoặc báo cáo.

#### 2. Cài đặt và xác thực

```bash
npm install -g @openai/codex-security    # hoặc chạy qua npx cho từng lệnh
codex-security --version
codex-security info --json               # trạng thái đăng nhập, cấu hình
codex-security scan --help               # danh sách cờ của phiên bản đang cài
```

Xác thực: `--auth chatgpt` (phiên ChatGPT cục bộ, dùng cho thao tác thường lệ) hoặc `--auth api-key` (môi trường CI, khi có key được phê duyệt).

#### 3. Chuẩn bị context

Chất lượng quét phụ thuộc context. Trước khi quét, xác định: tài sản quan trọng nhất cần bảo vệ, nơi input không tin cậy đi vào (trust boundary), control hiện có, và những fact triển khai không chứng minh được từ source.

**Tệp `SECURITY.md`** ở root repository (commit vào repo, là context bền vững), gồm sáu mục: Assets and sensitive data; Entry points and trust boundaries; Mitigating controls; Reportable conditions; Exclusions; Proof and coverage expectations. Mỗi khẳng định phải có nguồn trong mã; phần không chứng minh được ghi rõ UNKNOWN; không dùng tệp này để ẩn finding hoặc biện minh cho giả định không có bằng chứng.

**Tài liệu context bổ sung** (không commit vào repo): truyền bằng `--knowledge-base`, chấp nhận Markdown/text/PDF/Word, có thể lặp cờ cho nhiều tệp. Cấu trúc tối thiểu: Asset; Trust boundary; Existing control; Deployment assumption (unknown unless confirmed); Reporting requirement. Kiểm tra tệp đọc được trước khi quét (lệnh chỉ đọc, chạy được trên cả bash và PowerShell):

```bash
node -e "const fs=require('node:fs');const p=process.argv[1];if(!fs.lstatSync(p).isFile())throw new Error('Not a file: '+p);fs.accessSync(p,fs.constants.R_OK);console.log('OK: '+p)" ../security-context.md
```

#### 4. Chọn mục tiêu quét

Ba chế độ loại trừ lẫn nhau — không kết hợp `--path` với `--diff` hoặc `--working-tree`:

| Chế độ | Cú pháp | Dùng cho |
| --- | --- | --- |
| Toàn repository | `codex-security scan .` | Đánh giá toàn bộ ứng dụng |
| Một thành phần | `--path <thư-mục>` | Rà soát tập trung một module |
| Thay đổi chưa commit | `--working-tree --base HEAD` | Review diff cục bộ trước khi commit |
| So sánh hai revision | `--diff BASE --head HEAD` | Review một khoảng commit |

#### 5. Chạy quét

**5.1. Dry-run trước.** Xác thực input cục bộ (mục tiêu, context, model) mà không gọi mô hình:

```bash
codex-security scan . --auth chatgpt --mode standard \
  --knowledge-base ../security-context.md \
  --model <tên-model> --effort high \
  --output-dir ../scan-results/preview --dry-run
```

Dry-run thành công không chứng minh nội dung tài liệu context, không xác thực mô hình và không tạo finding.

**5.2. Quét chính thức.** `--mode standard` cho đánh giá thường lệ; `--mode deep` khi cần khám phá rộng hơn (tốn thời gian và chi phí nhiều hơn):

```bash
codex-security scan . --auth chatgpt --mode standard \
  --knowledge-base ../security-context.md \
  --model <tên-model> --effort high \
  --output-dir ../scan-results/full-app
```

Cờ hữu ích:

| Cờ | Ý nghĩa |
| --- | --- |
| `--auth chatgpt` / `--auth api-key` | Phương thức xác thực |
| `--output-dir <dir>` | Thư mục kết quả — đặt ngoài repo |
| `--json`, `--verbose` | Output máy đọc / chi tiết |
| `--max-cost <usd>` | Ước lượng trần chi (không phải bảo đảm) |
| `--fail-on-severity <mức>` | Mã thoát ≠ 0 khi có finding đạt mức — dùng trong CI |
| `--archive-existing` | Lưu trữ kết quả cũ trước khi tạo output mới |

**5.3. Trong lúc quét chạy.** Chờ quét hiện tại kết thúc, không khởi chạy bản sao. Nếu thư mục kết quả đã có dữ liệu: giữ nguyên evidence và dùng thư mục mới (ví dụ `...-run-2`); chỉ dùng `--archive-existing` khi chủ sở hữu phê duyệt việc di chuyển evidence. Không mô tả quét chưa xong là hoàn thành.

#### 6. Đọc kết quả

Một quét hoàn thành tạo bốn artifact:

| Tệp | Nội dung |
| --- | --- |
| `scan-manifest.json` | Mục tiêu, phạm vi, cấu hình công cụ của lần quét |
| `findings.json` | Finding có bằng chứng kèm theo |
| `coverage.json` | Phần đã review và phần incomplete/unknown |
| `report.md` | Tóm tắt cho người đọc |

Xem history: `codex-security scans list . --scan-root ../scan-results` và `codex-security scans show SCAN_ID`. Nếu quét bị gián đoạn hoặc không có scan nào lưu: review trực tiếp các tệp partial và ghi kết quả là incomplete, không tự chế scan ID.

Quy tắc đọc:

- Đếm finding theo lần quét này (`findings.json`), không theo history toàn repository.
- Coverage chỉ có ba trạng thái: complete, partial, unknown. Partial hoặc unknown không đồng nghĩa với sạch.
- Khi các artifact mâu thuẫn (ví dụ report ghi 0 finding nhưng ledger ghi failed và coverage ghi partial): lấy trạng thái ledger và coverage làm điểm quyết định.

#### 7. Phân loại finding (triage)

Với mỗi finding, trả lời bốn câu hỏi: input nào đi đến operation nhạy cảm nào; control nào thiếu, bị bypass hoặc không đủ; bằng chứng source nào ủng hộ hoặc phản bác; coverage là complete, partial hay unknown.

Verdict chỉ có một trong ba:

| Verdict | Điều kiện |
| --- | --- |
| `confirmed` | Bằng chứng source ủng hộ đường bị ảnh hưởng và control bắt buộc thiếu hoặc không đầy đủ |
| `not_actionable` | Có control xác minh bằng source bảo vệ trọn đường liên quan; trích đúng guard/sanitizer làm counterevidence |
| `needs_review` | Control chỉ phủ một phần; fact triển khai unknown; coverage incomplete; hoặc evidence không giải quyết được claim |

Một control trên route này không chứng minh route khác được bảo vệ; fix chỉ che một phần thì ghi là partial remediation.

Ghi false-positive chỉ khi đủ cả ba điều kiện: occurrence ID thật từ quét đã hoàn thành, counterevidence có nguồn trong mã, chủ repository phê duyệt:

```bash
codex-security findings false-positive OCCURRENCE_ID --reason "lý do có nguồn trong mã, đã được duyệt"
```

Xuất kết quả cho công cụ khác (chỉ với quét đã hoàn thành; `--export-format` nhận `sarif`, `json` hoặc `csv`):

```bash
codex-security export ../scan-results/full-app --export-format sarif \
  --output ../scan-results/full-app.sarif --source-root .
```

#### 8. Đề xuất và áp dụng bản vá

1. Chọn một finding đã triage là `confirmed`, tạo patch (xem `codex-security patch --help` cho cờ của phiên bản đang dùng; lệnh gọi mô hình, cần kiểm tra ủy quyền và chi phí).
2. Review diff trước khi áp: patch chỉ chạm file dự định, giải quyết đúng control liên quan, giữ hành vi hợp lệ, không tắt test và không thêm dependency lạ.
3. Áp patch khi được duyệt, rồi kiểm tra hành vi hợp lệ và working tree:

```bash
node --test tests/<bộ-test-hợp-lệ>.mjs
git diff --check
git diff --stat
```

4. Giữ thay đổi chưa commit đến khi được phê duyệt commit. Không chạy ứng dụng, không tái tạo lỗ hổng và không tạo input kích hoạt trong quá trình vá.

#### 9. Quét nhiều repository (bulk)

Tạo tệp CSV ngoài mọi repository, pin đúng revision 40 ký tự cho từng repository được ủy quyền:

```csv
id,repository,revision,mode
app-1,https://github.com/<org>/<repo-1>.git,<40-ký-tự-sha>,standard
app-2,https://github.com/<org>/<repo-2>.git,<40-ký-tự-sha>,standard
```

Chạy chiến dịch:

```bash
codex-security bulk-scan ../repositories.csv --output-dir ../bulk-security-results \
  --workers 4 --max-attempts 1 --mode standard --model <tên-model> --effort high
```

`--workers` giới hạn số quét đồng thời (không phải tổng chi tiêu); `--max-attempts` giới hạn số lần thử mỗi repository; chiến dịch không có trần chi tiêu tổng — phê duyệt ngân sách trước khi chạy. Kết quả gồm `manifest.json` (trạng thái tổng), `results.jsonl` (ledger từng lần thử: id, status, attempt, cost) và `artifacts/<REPO>/attempt-1/`.

Đọc ledger nhanh (script chỉ đọc, chạy được trên cả bash và PowerShell):

```bash
node -e "const fs=require('node:fs');const f=process.argv[1];if(!fs.existsSync(f)){console.log('Chưa có lần thử nào');process.exit(0)};const rows=fs.readFileSync(f,'utf8').trim().split(/\r?\n/).map(JSON.parse);console.table(rows.map(({id,status,attempt,cost})=>({id,status,attempt,estimatedUsd:cost?.estimatedUsd??'không báo cáo'})))" ../bulk-security-results/results.jsonl
```

Quy tắc:

- Exit code 2 nghĩa là chiến dịch failed/incomplete, kể cả khi từng repository riêng lẻ báo thành công.
- Một repository được coi là hoàn thành khi coverage đầy đủ và đủ artifact gốc; kết quả partial, failed, unknown vẫn là evidence vận hành nhưng không phải security pass.
- Failed attempt vẫn có thể tốn chi phí mô hình, kể cả khi cost không hiện trong ledger; không chạy lại sau thất bại nếu chưa được phê duyệt riêng.

#### 10. Tích hợp

- Xuất SARIF/JSON/CSV vào công cụ quản lý lỗ hổng hoặc pipeline CI (mục 7).
- `install-hook` (git hook), `skills`, `completions`: là thay đổi cấu hình, cần ủy quyền riêng trước khi cài.
- `mcp`: hiện chỉ đọc (read-only); quét, xuất, xác thực, validate và patch vẫn chạy qua CLI.
- CI: dùng `--fail-on-severity` để chặn pipeline khi có finding vượt mức quy định.

#### 11. Checklist vận hành (chạy trước khi báo cáo)

- [ ] Có thể giải thích CLI đang cài, phương thức auth, context đã duyệt, và ba chế độ mục tiêu loại trừ lẫn nhau.
- [ ] `SECURITY.md` / tài liệu `--knowledge-base` liệt kê asset, trust boundary, control, điều kiện báo cáo, exclusion, kỳ vọng proof — phần không chứng minh được ghi UNKNOWN.
- [ ] Đã đọc evidence gốc (`findings.json`), coverage và scan history — hoặc ghi trung thực rằng run incomplete.
- [ ] Mọi finding trong báo cáo là một finding thật, chưa xử lý, có nguồn trong source — có ID, severity, source path, revision, evidence, owner. Nếu không có finding thật: dừng, không bịa.
- [ ] Coverage được ghi là complete/partial/unknown, tách khỏi trạng thái quét.
- [ ] Bản vá (nếu có) đã qua kiểm tra hành vi hợp lệ và chưa commit cho đến khi được duyệt.
- [ ] Không có credentials, token, secret trong bất kỳ evidence nào.

#### 12. Bảng lệnh tham khảo nhanh

```bash
# Thiết lập và kiểm tra
codex-security --version
codex-security info --json
codex-security scan --help

# Quét đơn (chọn đúng một trong ba chế độ mục tiêu, xem mục 4)
codex-security scan . --auth chatgpt --mode standard \
  [--path <dir> | --working-tree --base HEAD | --diff BASE --head HEAD] \
  --knowledge-base ../security-context.md \
  --model <tên-model> --effort high \
  --output-dir ../scan-results/<tên> [--dry-run] [--max-cost <usd>]

# Scan đã lưu
codex-security scans list . --scan-root ../scan-results
codex-security scans show SCAN_ID

# Findings
codex-security findings false-positive OCCURRENCE_ID --reason "lý do đã duyệt"

# Xuất kết quả
codex-security export <scan-dir> --export-format sarif|json|csv \
  --output <đích> --source-root .

# Quét nhiều repository
codex-security bulk-scan ../repositories.csv --output-dir ../bulk-results \
  --workers 4 --max-attempts 1 --mode standard --model <tên-model> --effort high

# Tiện ích (xem --help trước khi dùng; một số lệnh gọi mô hình)
codex-security patch --help
codex-security validate --help
codex-security install-hook --help
codex-security mcp --help
codex-security skills --help
codex-security completions --help
```

#### 13. Thuật ngữ

| Thuật ngữ | Nghĩa |
| --- | --- |
| Finding | Vấn đề bảo mật công cụ báo cáo kèm evidence trong source |
| Coverage | Phần mã đã được review: complete / partial / unknown |
| Counterevidence | Bằng chứng trong source bác bỏ một finding (ví dụ sanitizer cụ thể) |
| Knowledge-base | Tài liệu context bổ sung ngoài repo, truyền bằng `--knowledge-base` |
| Ledger | `results.jsonl` ghi trạng thái từng lần thử trong bulk campaign |
| Occurrence | Một vị trí cụ thể của finding trong repository |
| Trust boundary | Nơi input không tin cậy đi vào logic ứng dụng |

### V. OWASP Dependency-Check và Trivy (kiểm tra thành phần bên thứ ba)

#### 1. OWASP Dependency-Check

- **Giới thiệu:** công cụ xác định thư viện và phiên bản trong dự án, đối chiếu với cơ sở dữ liệu CVE của NVD.
- **Chạy:** dùng CLI hoặc plugin Maven/Gradle. Ví dụ CLI:

```powershell
dependency-check --project "app" --scan .\ --format HTML --out .\reports
```

- **Lưu ý:** lần chạy đầu cần tải dữ liệu NVD và cần API key NVD để tránh giới hạn tốc độ. Kết quả có thể chứa cảnh báo sai (CPE không khớp), cần kiểm tra thủ công.

#### 2. Trivy

- **Giới thiệu:** công cụ quét lỗ hổng cho thư viện, container image, file cấu hình (IaC) và bí mật bị lộ.
- **Chạy:** ví dụ quét thư mục dự án:

```powershell
trivy fs --severity HIGH,CRITICAL .\
```

- Quét image container: `trivy image <tên-image>`.

Chọn một trong hai công cụ hoặc dùng cả hai; cần ghi phiên bản cơ sở dữ liệu lỗ hổng tại thời điểm quét.

### VI. Kiểm tra SSL/TLS và HTTPS (testssl.sh)

#### 1. Nội dung kiểm tra

- Phiên bản giao thức: chỉ cho phép TLS 1.2 và TLS 1.3. Tắt SSLv2, SSLv3, TLS 1.0 và TLS 1.1 (đã bị khuyến nghị loại bỏ bởi IETF và các trình duyệt chính).
- Bộ mã hóa (cipher suite): loại bỏ mã hóa yếu (RC4, 3DES, NULL, EXPORT), yêu cầu forward secrecy (ECDHE/DHE) và AEAD (AES-GCM, ChaCha20-Poly1305).
- Chứng chỉ: hợp lệ, chưa hết hạn, khớp tên miền, chuỗi tin cậy đầy đủ, khóa đủ dài (RSA ≥ 2048 bit hoặc ECDSA P-256 trở lên), không dùng SHA-1.
- HSTS: header `Strict-Transport-Security` với `max-age` đủ lớn; cân nhắc `includeSubDomains` và `preload` khi đã kiểm tra kỹ.
- Lỗ hổng TLS đã biết: kiểm tra các lỗ hổng như Heartbleed, POODLE, ROBOT, và các lỗ hổng cấu hình khác mà testssl.sh hỗ trợ.
- Chuyển hướng HTTP sang HTTPS và tài nguyên hỗn hợp (mixed content).

#### 2. Cách thức kiểm tra

**Công cụ 1: testssl.sh** (chạy trên Linux/macOS, hoặc WSL/Docker trên Windows)

- Cài đặt: clone từ GitHub chính thức (https://github.com/testssl/testssl.sh) hoặc dùng Docker image `drwetter/testssl.sh`. Bản đã kiểm tra khi cập nhật: v3.2.5.
- Chạy:

```bash
./testssl.sh --severity HIGH https://app.example.com
```

- Xuất báo cáo: `--jsonfile result.json` hoặc `--htmlfile result.html`.

**Công cụ 2: Qualys SSL Labs** (dùng cho kiểm tra từ bên ngoài)

- Truy cập [ssllabs.com/ssltest](https://www.ssllabs.com/ssltest/) và nhập tên miền. Lưu ý: kết quả công khai và được lưu trên máy chủ của Qualys; không dùng cho hệ thống nội bộ hoặc khi chưa được phép công bố thông tin.

**Tiêu chí đánh giá:** không có mục HIGH hoặc CRITICAL; chỉ TLS 1.2+; có HSTS; chứng chỉ hợp lệ. Ghi kết quả kèm ngày kiểm tra và phiên bản công cụ.
