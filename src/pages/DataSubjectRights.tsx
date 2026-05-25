import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const DataSubjectRights = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8f4ee]">
      <div className="sticky top-0 bg-[#f8f4ee] border-b border-border z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1 hover:bg-black/5 rounded">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Quyền, nghĩa vụ chủ thể dữ liệu</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 py-6 text-[15px] leading-7 text-foreground space-y-2">
        <p className="italic text-muted-foreground">
          (Theo Luật số 91/2025/QH15 ngày 26 tháng 6 năm 2025 Luật bảo vệ dữ liệu cá nhân)
        </p>

        <p className="font-semibold pt-2">Điều 4. Quyền và nghĩa vụ của chủ thể dữ liệu cá nhân</p>

        <p className="font-medium">1. Quyền của chủ thể dữ liệu cá nhân bao gồm:</p>
        <p>a) Được biết về hoạt động xử lý dữ liệu cá nhân;</p>
        <p>b) Đồng ý hoặc không đồng ý, yêu cầu rút lại sự đồng ý cho phép xử lý dữ liệu cá nhân;</p>
        <p>c) Xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu cá nhân;</p>
        <p>d) Yêu cầu cung cấp, xóa, hạn chế xử lý dữ liệu cá nhân; gửi yêu cầu phản đối xử lý dữ liệu cá nhân;</p>
        <p>đ) Khiếu nại, tố cáo, khởi kiện, yêu cầu bồi thường thiệt hại theo quy định của pháp luật;</p>
        <p>
          e) Yêu cầu cơ quan có thẩm quyền hoặc cơ quan, tổ chức, cá nhân liên quan đến xử lý dữ liệu
          cá nhân thực hiện các biện pháp, giải pháp bảo vệ dữ liệu cá nhân của mình theo quy định của
          pháp luật.
        </p>

        <p className="font-medium pt-2">2. Nghĩa vụ của chủ thể dữ liệu cá nhân bao gồm:</p>
        <p>a) Tự bảo vệ dữ liệu cá nhân của mình;</p>
        <p>b) Tôn trọng, bảo vệ dữ liệu cá nhân của người khác;</p>
        <p>
          c) Cung cấp đầy đủ, chính xác dữ liệu cá nhân của mình theo quy định của pháp luật, theo hợp
          đồng hoặc khi đồng ý cho phép xử lý dữ liệu cá nhân của mình;
        </p>
        <p>
          d) Chấp hành pháp luật về bảo vệ dữ liệu cá nhân và tham gia phòng, chống hoạt động xâm phạm
          dữ liệu cá nhân.
        </p>

        <p className="font-medium pt-2">
          3. Chủ thể dữ liệu cá nhân khi thực hiện quyền và nghĩa vụ của mình phải tuân thủ đầy đủ các
          nguyên tắc sau đây:
        </p>
        <p>
          a) Thực hiện theo quy định của pháp luật; tuân thủ nghĩa vụ của chủ thể dữ liệu cá nhân theo
          hợp đồng. Việc thực hiện quyền và nghĩa vụ của chủ thể dữ liệu cá nhân phải nhằm mục đích bảo
          vệ quyền, lợi ích hợp pháp của chính chủ thể dữ liệu cá nhân đó;
        </p>
        <p>
          b) Không được gây khó khăn, cản trở việc thực hiện quyền, nghĩa vụ pháp lý của bên kiểm soát
          dữ liệu cá nhân, bên kiểm soát và xử lý dữ liệu cá nhân, bên xử lý dữ liệu cá nhân;
        </p>
        <p>
          c) Không được xâm phạm đến quyền, lợi ích hợp pháp của Nhà nước, cơ quan, tổ chức và cá nhân
          khác.
        </p>

        <p className="pt-2">
          4. Cơ quan, tổ chức, cá nhân có trách nhiệm tạo điều kiện thuận lợi, không được gây khó khăn,
          cản trở việc thực hiện quyền và nghĩa vụ của chủ thể dữ liệu cá nhân theo quy định của pháp
          luật.
        </p>
        <p>
          5. Khi nhận được yêu cầu của chủ thể dữ liệu cá nhân để thực hiện quyền của chủ thể dữ liệu
          cá nhân quy định tại khoản 1 Điều này, bên kiểm soát dữ liệu cá nhân, bên kiểm soát và xử lý
          dữ liệu cá nhân phải kịp thời thực hiện trong thời hạn theo quy định của pháp luật.
        </p>
        <p>Chính phủ quy định chi tiết khoản này.</p>
      </div>
    </div>
  );
};

export default DataSubjectRights;
