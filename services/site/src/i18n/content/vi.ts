import type { ContentOverlay } from "./source"

export const content = {
  products: {
    desktop: {
      name: "Desktop",
      body: "Phiên, tab, diff, trình duyệt tích hợp và tiện ích trên macOS, Windows và Linux.",
      action: "Tải xuống",
    },
    terminal: {
      name: "Terminal",
      body: "Giao diện terminal nhanh, chạy trong mọi shell, trình soạn thảo hoặc máy chủ từ xa.",
      action: "Cài đặt",
    },
    mobile: {
      name: "Mobile",
      body: "Bắt đầu, điều hướng và duyệt phiên từ điện thoại, ở bất kỳ đâu.",
      action: "Tải xuống",
    },
    sdk: {
      name: "SDK",
      body: "Điều khiển OpenCode từ script, job CI và công cụ của bạn.",
      action: "Đọc tài liệu",
    },
    mini: {
      name: "Mini",
      body: "Giao diện terminal tối giản. Câu trả lời in vào lịch sử cuộn, với một dòng nhập ở dưới.",
      action: "Cài đặt",
    },
  },
  productDetails: {
    desktop: {
      title: "OpenCode | Ứng dụng desktop cho macOS, Windows và Linux",
      description:
        "Chạy bao nhiêu agent OpenCode cũng được, song song, xem mọi thay đổi trong trình duyệt bên cạnh và tiếp tục trên mọi thiết bị. Dành cho macOS, Windows và Linux.",
      intro:
        "Chạy nhiều agent cùng lúc, mỗi phiên một tab. Xem mọi thay đổi dạng diff, ghi chú trên bất kỳ dòng nào và kiểm tra kết quả trong trình duyệt tích hợp. Dành cho macOS, Windows và Linux.",
      showcase: {
        "parallel-agents": {
          title: "Agent song song",
          body: "Bắt đầu bao nhiêu agent cũng được và để tất cả làm việc song song. Chuyển giữa chúng khi từng agent xong việc.",
        },
        "see-it-in-the-browser": {
          title: "Xem trên trình duyệt",
          body: "Ứng dụng mở trong trình duyệt cạnh agent, nên cả hai đều thấy từng thay đổi vừa xong.",
        },
        "on-every-device": {
          title: "Trên mọi thiết bị",
          body: "Bắt đầu agent trên mọi thiết bị, rồi tiếp tục từ ứng dụng desktop, terminal hoặc điện thoại.",
        },
        "extend-it": {
          title: "Mở rộng",
          body: "Kết nối công cụ và dịch vụ để agent làm việc với bất cứ thứ gì. Hoặc để OpenCode tự xây plugin, với giao diện riêng trên thanh bên.",
        },
      },
    },
    terminal: {
      title: "OpenCode | Giao diện terminal cho tác nhân lập trình mã nguồn mở",
      description:
        "Giao diện terminal nhanh cho OpenCode, chạy trong mọi shell, trình soạn thảo hoặc máy chủ từ xa. Mô tả việc bạn muốn, xem từng sửa dạng diff và duyệt lệnh.",
      intro:
        "Giao diện terminal nhanh, chạy trong mọi shell, trình soạn thảo hoặc máy chủ từ xa. Nói việc bạn muốn bằng lời thường, xem từng sửa dạng diff, và chọn lệnh nào được tự chạy.",
      features: {
        "any-terminal": {
          title: "Mọi terminal",
          body: "Chạy trong mọi shell, trong terminal của trình soạn thảo hoặc trên máy chủ từ xa.",
        },
        "diffs-in-the-timeline": {
          title: "Diff trên dòng thời gian",
          body: "Xem từng sửa dạng diff trên dòng thời gian, ngay khi agent thực hiện.",
        },
        "pick-up-later": {
          title: "Tiếp tục sau",
          body: "Tiếp tục phiên gần nhất với -c, hoặc phiên bất kỳ với -s.",
        },
        "one-off-runs": {
          title: "Chạy một lần",
          body: "opencode run gửi một tin nhắn và in câu trả lời.",
        },
        "agents-and-commands": {
          title: "Agent và lệnh",
          body: "Đổi agent bằng shift+tab và mở mọi lệnh bằng ctrl+p.",
        },
        "auto-approve": {
          title: "Tự duyệt",
          body: "Chạy với --auto để cho phép mọi hành động bạn chưa từ chối.",
        },
        "any-server": {
          title: "Mọi máy chủ",
          body: "Kết nối tới máy chủ OpenCode bằng URL với --server.",
        },
        "usage-stats": {
          title: "Thống kê sử dụng",
          body: "opencode stats hiện thống kê sử dụng có thể chia sẻ.",
        },
      },
      showcase: {
        "ask-in-plain-words": {
          title: "Nói bằng lời thường",
          body: "Gõ việc bạn muốn, và agent hiện kế hoạch trong lúc làm.",
        },
        "approve-what-runs": {
          title: "Duyệt việc được chạy",
          body: "Các sửa hiện dạng diff, và lệnh chờ bạn cho phép.",
        },
        "make-it-yours": {
          title: "Làm theo ý bạn",
          body: "Đổi giao diện bằng một phím tắt, từ mặc định tới tokyonight và hơn thế.",
        },
        mini: {
          title: "Mini",
          body: "Chạy opencode mini và câu trả lời in vào lịch sử cuộn của bạn.",
        },
      },
    },
    mobile: {
      title: "OpenCode | Mobile, phiên lập trình trên điện thoại",
      description: "Bắt đầu và điều hướng phiên OpenCode từ điện thoại. Nói chuyện với agent khi nó chạy trên máy tính của bạn.",
      intro:
        "Bắt đầu và điều hướng phiên từ điện thoại, ở bất kỳ đâu. Gọi một phiên và nói với agent, hoặc mở phiên bất kỳ để tiếp tục chỗ đã dừng, tất cả trên OpenCode đang chạy trên máy tính của bạn.",
      showcase: {
        voice: {
          title: "Giọng nói",
          body: "Gọi một phiên và nói việc bạn cần. Agent trả lời thành tiếng.",
        },
        sessions: {
          title: "Phiên",
          body: "Mở phiên bất kỳ để xem nó đang ở đâu, rồi tiếp tục chỗ đã dừng.",
        },
        results: {
          title: "Kết quả",
          body: "Cuộc gọi cho bạn biết những gì đã đổi khi việc bạn yêu cầu xong.",
        },
      },
    },
    sdk: {
      title: "OpenCode | SDK TypeScript cho script, job CI và công cụ",
      description:
        "Điều khiển OpenCode từ script, job CI và công cụ của bạn. Client TypeScript có kiểu tạo phiên, gửi prompt và phát mọi sự kiện khi chúng xảy ra.",
      intro:
        "Điều khiển OpenCode từ script, job CI và công cụ của bạn. SDK chạy OpenCode trong tiến trình của bạn, với cấu hình và mô hình của bạn, và client có kiểu tạo phiên, gửi prompt và phát mọi sự kiện.",
      features: {
        "typescript-client": {
          title: "Client TypeScript",
          body: "Yêu cầu và sự kiện có kiểu, cùng giá trị với @opencode/client.",
        },
        "sessions-from-code": {
          title: "Phiên từ mã",
          body: "Tạo phiên và gửi prompt từ script bất kỳ.",
        },
        "any-model": {
          title: "Mọi mô hình",
          body: "Dùng các mô hình mà bản cài OpenCode của bạn có.",
        },
        "npm-or-bun": {
          title: "npm hoặc bun",
          body: "Cài bằng npm i @opencode/sdk hoặc bun add @opencode/sdk.",
        },
        "in-process-host": {
          title: "Host trong tiến trình",
          body: "Chạy OpenCode trong bộ nhớ, không qua mạng.",
        },
        "your-plugins": {
          title: "Plugin của bạn",
          body: "Truyền plugin của bạn khi tạo host trong tiến trình.",
        },
        "promise-or-effect": {
          title: "Promise hoặc Effect",
          body: "API Promise và API Effect với cùng giá trị.",
        },
        "cloudflare-workers": {
          title: "Cloudflare Workers",
          body: "Chạy OpenCode trong một Cloudflare Durable Object trên Workers.",
        },
      },
      showcase: {
        "fix-ci-from-code": {
          title: "Sửa CI từ mã",
          body: "Một script ngắn nhờ OpenCode sửa test đang lỗi, rồi chạy lại.",
        },
        "follow-every-step": {
          title: "Theo từng bước",
          body: "Phát sự kiện để thấy từng công cụ agent gọi, ngay khi nó xảy ra.",
        },
        "build-your-own-tools": {
          title: "Xây công cụ riêng",
          body: "Gắn OpenCode vào bot, bảng điều khiển và quy trình bằng vài dòng.",
        },
        "in-your-process": {
          title: "Trong tiến trình của bạn",
          body: "Chạy OpenCode trong tiến trình của bạn, với cấu hình và mô hình của bạn.",
        },
      },
    },
    mini: {
      title: "OpenCode | Mini, giao diện terminal tối giản cho agent",
      description:
        "Mini chạy OpenCode trong giao diện terminal tối giản. Câu trả lời in vào lịch sử cuộn của chính terminal, và chỉ còn dòng nhập cùng một dòng trạng thái ở dưới.",
      intro:
        "Giao diện terminal tối giản cho OpenCode. Chạy opencode mini và câu trả lời in thẳng vào lịch sử cuộn của terminal, nên bạn cuộn, tìm và sao chép như mọi kết quả khác. Chỉ dòng nhập và một dòng trạng thái ở dưới cùng.",
      features: {
        "your-scrollback": {
          title: "Lịch sử cuộn của bạn",
          body: "Câu trả lời trở thành lịch sử terminal bình thường.",
        },
        "one-prompt": {
          title: "Một dòng nhập",
          body: "Agent, mô hình, ngữ cảnh và chi phí trên một dòng trạng thái.",
        },
        permissions: {
          title: "Quyền",
          body: "Cho phép sửa và lệnh ngay từ vùng nhập.",
        },
        "how-much-shows": {
          title: "Hiện bao nhiêu",
          body: "Yên, mặc định hoặc tất cả, cho phần suy nghĩ và kết quả công cụ.",
        },
        "pick-up-later": {
          title: "Tiếp tục sau",
          body: "Tiếp tục phiên gần nhất với -c, hoặc phiên bất kỳ với -s.",
        },
        "same-opencode": {
          title: "Cùng một OpenCode",
          body: "Cùng máy chủ, agent và mô hình với các ứng dụng khác.",
        },
        agents: {
          title: "Agent",
          body: "Đổi agent ngay từ dòng nhập.",
        },
        compact: {
          title: "Thu gọn",
          body: "Thu một phiên dài bằng /compact.",
        },
      },
    },
  },
  extensionCard: {
    name: "Tiện ích",
    body: "Dùng OpenCode trong VS Code, hoặc trong Zed và trình soạn thảo khác qua ACP.",
    action: "Cài đặt",
  },
  extensions: {
    browse: {
      name: "Browse",
      body: "Để agent dùng trình duyệt thật của bạn.",
      title: "OpenCode | Browse, trình duyệt thật của bạn cho agent lập trình",
      description:
        "Browse để OpenCode và các client MCP khác dùng trình duyệt thật của bạn. Agent đọc, bấm, gõ, chụp màn hình, ghi tab và trả bước đăng nhập cùng 2FA lại cho bạn.",
      intro:
        "Một máy chủ MCP và tiện ích Chromium để agent dùng trình duyệt thật của bạn, với tab, phiên đăng nhập và tiện ích của bạn. Chúng mở tab ở nền, gom lại cho khỏi vướng, rồi đọc trang, bấm, gõ, chụp màn hình và ghi tab. Đến lượt bạn, với đăng nhập, 2FA hoặc thanh toán, chúng trả tab lại và tiếp tục khi bạn bấm Continue.",
      features: {
        "your-real-browser": {
          title: "Trình duyệt thật của bạn",
          body: "Chrome, Edge, Brave, Arc, Helium, Vivaldi, Opera và Chromium.",
        },
        "out-of-your-way": {
          title: "Không cản đường",
          body: "Tab của agent mở ở nền, trong nhóm đã thu gọn.",
        },
        handoffs: {
          title: "Chuyển tay",
          body: "Tự làm bước đăng nhập hoặc 2FA, rồi bấm Continue.",
        },
        "lend-a-tab": {
          title: "Cho mượn một tab",
          body: "Bấm nút trên thanh công cụ để đưa agent một tab bạn đang mở.",
        },
        "record-and-capture": {
          title: "Ghi và chụp",
          body: "Ảnh chụp màn hình, bản ghi tab và lưu lượng mạng.",
        },
        "any-mcp-client": {
          title: "Mọi client MCP",
          body: "OpenCode, Claude Code, Cursor, Codex, Zed và nhiều client khác.",
        },
        "all-your-logins": {
          title: "Mọi phiên đăng nhập",
          body: "Agent dùng các trang bạn đã đăng nhập. Không khóa, không cài thêm.",
        },
        "allowed-sites": {
          title: "Trang được phép",
          body: "Giữ tab của agent trên các trang bạn chỉ định.",
        },
      },
      install:
        "Hãy cài [tiện ích Chrome] trước. Tiện ích sẽ hướng dẫn các bước còn lại. Để cài CLI trực tiếp (bạn không cần làm vậy), dùng một trong các cách sau.",
    },
  },
  apps: {
    browse: {
      category: "Điều khiển trình duyệt cho agent",
      body: "Để agent dùng trình duyệt thật của bạn, với phiên đăng nhập và tab của bạn.",
    },
    hex: {
      category: "Nhập liệu bằng giọng nói",
      body: "Nhập liệu bằng giọng nói trên thiết bị, cho mọi ứng dụng.",
    },
    opentunnel: {
      category: "Đường hầm cục bộ",
      body: "URL HTTPS công khai cho ứng dụng chạy trên máy bạn.",
    },
    opentui: {
      category: "Thư viện",
      body: "Thư viện để xây giao diện người dùng trên terminal.",
    },
  },
  getStarted: {
    title: "Bắt đầu",
    lead: "Cách bắt đầu dễ nhất là tải OpenCode và dùng mô hình miễn phí. Không cần tài khoản. Muốn thêm, hãy mang thuê bao của bạn hoặc dùng OpenCode Go.",
    phrases: {
      "download-opencode": { text: "tải OpenCode" },
      "free-models": { text: "mô hình miễn phí" },
      "your-own-subscription": { text: "thuê bao của bạn" },
      "a-subscription-you-already-have": { text: "thuê bao bạn đã có" },
      "opencode-go": { text: "OpenCode Go" },
    },
    subscriptions: {
      "chatgpt-plus-pro": { name: "ChatGPT Plus/Pro" },
      "github-copilot": { name: "GitHub Copilot" },
    },
    plans: {
      "opencode-go": { name: "OpenCode Go" },
      "opencode-go-plus": { name: "OpenCode Go Plus" },
    },
    steps: {
      download: { title: "Tải xuống", line: "Desktop, terminal hoặc điện thoại." },
      "use-free-models": {
        title: "Dùng mô hình miễn phí",
        line: "OpenCode có sẵn một bộ mô hình miễn phí. Không cần tài khoản.",
      },
      "add-more-models": {
        title: "Thêm mô hình",
        line: "Mang thuê bao của bạn, hoặc dùng các mô hình được chọn của OpenCode Go từ 10 USD mỗi tháng.",
      },
    },
    sentence: "Tải OpenCode, bắt đầu với mô hình miễn phí, rồi mang thuê bao của bạn hoặc OpenCode Go khi bạn muốn thêm.",
  },
  byos: {
    title: "Mang thuê bao của bạn",
    headline: "Dùng các thuê bao bạn đã có.",
    line: "Đăng nhập bằng ChatGPT Plus hoặc Pro, hoặc GitHub Copilot. Hoặc dùng một thuê bao OpenCode.",
    yours: {
      label: "Thuê bao của bạn",
      items: {
        "chatgpt-plus-pro": { name: "ChatGPT Plus/Pro" },
        "github-copilot": { name: "GitHub Copilot" },
      },
    },
    planLinks: ["Thuê bao OpenCode", "OpenCode Go"],
    ours: { label: "Gói OpenCode" },
  },
  brand: {
    title: "OpenCode | Hướng dẫn thương hiệu, logo, chữ ký và màu",
    description:
      "Hướng dẫn thương hiệu OpenCode. Tải logo và chữ ký bản sáng và tối, xem màu thương hiệu, và đọc quy tắc khi dùng chúng.",
    hero: {
      title: "Hướng dẫn thương hiệu",
      body: "Tài nguyên và tệp để bạn làm việc với thương hiệu OpenCode.",
      all: { text: "Tải mọi tài nguyên" },
      copy: { text: "Quy tắc cho agent", copied: "Đã sao chép quy tắc" },
    },
    naming: {
      title: "Cách viết tên",
      body: "Viết OpenCode thành một từ, O hoa và C hoa. Không viết Opencode, Open Code, OpenCode AI hay Open-Code.",
      code: "Chỉ dùng `opencode` chữ thường trong mã và tên gói, như `opencode-figma` hoặc `@acme/opencode-plugin`.",
    },
    families: {
      logo: {
        title: "Logo",
        body: "Logo đứng riêng, cho biểu tượng ứng dụng, ảnh đại diện và chỗ nhỏ. Bản vuông thêm lề cho nơi cắt thành hình vuông.",
        assets: {
          light: { name: "Sáng" },
          dark: { name: "Tối" },
          "square-light": { name: "Vuông, sáng" },
          "square-dark": { name: "Vuông, tối" },
        },
      },
      wordmark: {
        title: "Chữ ký",
        body: "Tên đầy đủ bằng chữ OpenCode. Dùng ở nơi có chỗ để viết hết tên.",
        assets: {
          light: { name: "Sáng" },
          dark: { name: "Tối" },
        },
      },
      "simple-wordmark": {
        title: "Chữ ký đơn sắc",
        body: "Bản chữ ký một màu, cho in, thêu và nơi chỉ cho phép một màu.",
        assets: {
          light: { name: "Sáng" },
          dark: { name: "Tối" },
        },
      },
    },
    icons: {
      title: "Ảnh đại diện",
      body: "Ảnh đại diện vuông 1024px cho Slack, Discord, GitHub và hồ sơ khác. Nền phủ kín ô vuông và logo nằm gọn trong vòng tròn, nên vẫn ổn khi bị cắt tròn.",
      items: {
        dark: { name: "Tối" },
        light: { name: "Sáng" },
      },
    },
    colors: {
      title: "Màu",
      body: "Logo và chữ ký dùng một mực ở ba độ đục, với mực nhạt hơn cho nền tối. Các giá trị dưới đây là màu trong tệp chuẩn. Chỉ dùng cho logo và chữ ký, không dùng cho chữ hay nền khác. Bấm một giá trị để sao chép.",
      palettes: {
        light: {
          name: "Sáng",
          swatches: {
            ink: { name: "Mực", use: "Viền logo và các chữ của “code”." },
            "ink-70": { name: "Mực 70%", use: "Các chữ của “open”.", ink: "Mực ở độ đục 70%." },
            "ink-20": { name: "Mực 20%", use: "Bóng trong của logo.", ink: "Mực ở độ đục 20%." },
          },
        },
        dark: {
          name: "Tối",
          swatches: {
            ink: { name: "Mực", use: "Viền logo và các chữ của “code”." },
            "ink-72": { name: "Mực 72%", use: "Các chữ của “open”.", ink: "Mực ở độ đục 72%." },
            "ink-28": { name: "Mực 28%", use: "Bóng trong của logo.", ink: "Mực ở độ đục 28%." },
          },
        },
      },
    },
    variants: {
      title: "Biến thể",
      body: "Chọn bản giữ logo rõ trên nền của bạn, tối trên nền sáng và sáng trên nền tối. Logo và chữ ký là tệp riêng, nên dùng một trong hai.",
      groups: {
        default: {
          name: "Mặc định",
          body: "Logo dùng gần như mọi nơi. Bóng trong của nó trong suốt. Trên trắng hoặc đen nó giống hai tông xám, và trên ảnh, chuyển sắc hay màu thì nền lộ qua.",
          rows: {
            logo: { title: "Logo", tiles: { dark: { name: "Tối" }, light: { name: "Sáng" } } },
            wordmark: { title: "Chữ ký", tiles: { dark: { name: "Tối" }, light: { name: "Sáng" } } },
          },
        },
        simple: {
          name: "Đơn giản",
          body: "Một màu, lỗ chữ mở và không có bóng trong. Dùng trên nền màu phẳng, cho in một màu và nơi không dùng được xám. Bản tối trên màu sáng, bản sáng trên màu tối.",
          rows: {
            wordmark: { title: "Chữ ký", tiles: { dark: { name: "Tối" }, light: { name: "Sáng" } } },
          },
        },
      },
    },
    usage: {
      title: "Cách dùng",
      body: "Dùng bản sáng trên nền sáng và bản tối trên nền tối. Logo và chữ ký tách riêng, nên dùng một trong hai, không đặt cả hai cùng lúc.",
      stroke: {
        title: "Một nét",
        body: "Khoảng cách trên trang này đo bằng nét. Một nét là độ dày viền logo, bằng một phần tư chiều rộng, nên logo rộng 4 nét và cao 5 nét.",
      },
      clearSpace: {
        title: "Khoảng trống",
        body: "Để ít nhất hai nét trống mỗi phía của logo và chữ ký. Với logo, một nét là độ dày viền, bằng một phần tư chiều rộng. Với chữ ký, một nét là độ dày chữ, bằng một phần bảy chiều cao.",
      },
      pixels: {
        title: "Pixel nguyên",
        body: "Tỷ lệ logo cố định ở 4:5, và một nét bằng một phần tư chiều rộng. Phóng theo bước 4 × 5px, để mọi cạnh và mọi nét rơi đúng pixel nguyên.",
        do: "giữ mọi cạnh và nét 4px trên pixel nguyên.",
        dont: "đổi kích thước logo lệch tỷ lệ 4:5, vì các cạnh sẽ rơi giữa pixel và bị mờ.",
        sizes: { logo: { title: "Logo" }, wordmark: { title: "Chữ ký" } },
      },
      minimumTitle: "Kích thước nhỏ nhất",
      minimum: {
        logo: { title: "Logo", body: "Ít nhất 16 × 20px, với nét 4px. Nhỏ hơn sẽ bị mờ." },
        wordmark: { title: "Chữ ký", body: "Ít nhất 117 × 21px, với nét 3px. Nhỏ hơn sẽ bị mờ." },
      },
    },
    donts: {
      title: "Không làm",
      body: "Những lỗi thường gặp khi dùng logo và chữ ký.",
      examples: {
        "two-tone": { caption: "tô lại logo bằng màu mới." },
        bright: { caption: "dùng một màu sáng duy nhất." },
        gradient: { caption: "tô logo bằng chuyển sắc." },
        inverted: { caption: "đổi chỗ các tông." },
        stretch: { caption: "kéo giãn hoặc bóp logo." },
        shadow: { caption: "thêm bóng đổ." },
        glow: { caption: "thêm hào quang hoặc viền ngoài." },
        lockup: { caption: "đặt chữ khác cạnh logo." },
        "low-contrast": { caption: "dùng xám trên xám với độ tương phản thấp." },
        color: { caption: "đặt logo hai tông xám lên nền màu, nơi các xám trở nên đục." },
      },
    },
    integrations: {
      title: "Tích hợp",
      body: "Plugin, nhà cung cấp và công cụ chạy với OpenCode, cùng dự án xây bằng OpenCode, có thể nói vậy. Dùng huy hiệu hoặc khóa đối tác, và đặt tên dự án để rõ đó là của bạn.",
      badges: {
        body: "Đặt huy hiệu trong README, tài liệu hoặc trang web và liên kết tới opencode.ai. Chọn tệp sáng hoặc tối cho nền của bạn (HTML tự đổi), và không đổi màu hay chữ.",
        sizes: "Mỗi kiểu có bản 20, 32 và 44px (Shields chỉ có 20px), dạng SVG và PNG ở 2×.",
        mono: "Mỗi tệp cũng có chữ OpenTUI Mono. Thêm -mono trước phần mở rộng, như opencode-works-with-a-light-20-mono.svg, hoặc -mono-caps cho OpenTUI Mono chữ hoa.",
        groups: {
          "works-with": {
            title: "Dùng với",
            alt: "Dùng với OpenCode",
            body: "Cho plugin, nhà cung cấp và công cụ chạy cùng OpenCode.",
          },
          "built-with": {
            title: "Xây bằng",
            alt: "Xây bằng OpenCode",
            body: "Cho dự án làm bằng OpenCode.",
          },
        },
        styles: {
          a: { name: "Khung" },
          c: { name: "Ô" },
          f: { name: "Đặc" },
          g: { name: "Shields" },
        },
      },
      lockup: {
        title: "Khóa đối tác",
        body: "Đặt logo OpenCode và logo đối tác cạnh nhau, với dấu × ở giữa. Để 3 nét trống mỗi bên của ×, chỉnh logo đối tác cao ngang logo OpenCode, và giữ khoảng trống quanh cả khóa.",
        partners: { github: { name: "GitHub" } },
      },
      naming: {
        title: "Đặt tên dự án",
        body: "Đưa tên của bạn lên trước, để rõ dự án là của bạn.",
        rule: "Viết `Linear for OpenCode` hoặc đặt tên gói `opencode-linear`. Không viết `OpenCode Linear` hay `Linear by OpenCode`.",
      },
    },
    trademarks: {
      title: "Nhãn hiệu",
      body: "OpenCode và logo OpenCode là nhãn hiệu của Anomaly. Không dùng chúng để ngụ ý Anomaly chứng thực hoặc tài trợ cho bạn, trong tên sản phẩm hoặc công ty, hoặc trên hàng hóa khi chưa được phép.",
      contact: { before: "Nếu có câu hỏi, gửi thư tới ", after: "." },
    },
  },
  press: {
    title: "OpenCode | Bộ báo chí với thông tin công ty và tài nguyên thương hiệu",
    description:
      "Bộ báo chí OpenCode, với thông tin về OpenCode và Anomaly, công ty đứng sau, cùng logo, chữ ký để tải và địa chỉ liên hệ cho câu hỏi báo chí.",
    hero: {
      title: "Báo chí",
      body: "Thông tin, tài nguyên thương hiệu và liên hệ để viết về OpenCode và Anomaly.",
    },
    company: {
      title: "Về Anomaly",
      lead: "Anomaly là công ty đứng sau OpenCode. Công ty xây công cụ mã nguồn mở cho nhà phát triển.",
      more: "Các dự án khác gồm SST và OpenTUI, đều mã nguồn mở trên [GitHub](github).",
      projects: {
        opencode: {
          name: "OpenCode",
          body: "Tác nhân lập trình mã nguồn mở, với ứng dụng desktop, terminal, điện thoại và SDK. Giấy phép MIT, hơn 220.000 sao GitHub.",
        },
        sst: {
          name: "SST",
          body: "Framework để xây ứng dụng full-stack trên hạ tầng của bạn. Giấy phép MIT, mở từ 2020, hơn 26.000 sao GitHub.",
        },
        opentui: {
          name: "OpenTUI",
          body: "Thư viện giao diện terminal bằng TypeScript, React hoặc Solid, với lõi viết bằng Zig. OpenCode dùng nó trong sản phẩm. Hơn 13.000 sao GitHub.",
        },
        "models-dev": {
          name: "Models.dev",
          body: "Cơ sở dữ liệu mã nguồn mở về thông số, giá và khả năng của mô hình AI, với API công khai. Liệt kê hơn 8.900 mô hình từ hơn 200 nhà cung cấp.",
        },
        hex: {
          name: "Hex",
          body: "Nhập liệu bằng giọng nói cho Mac, Windows và Linux. Hex chuyển giọng nói thành chữ trên thiết bị của bạn và dán vào mọi ứng dụng, nên âm thanh không rời máy.",
        },
        opentunnel: {
          name: "OpenTunnel",
          body: "CLI và SDK cấp cho ứng dụng trên máy bạn một URL HTTPS công khai. TLS kết thúc trên máy bạn, nên trạm chuyển không thấy nội dung rõ.",
        },
      },
      learnMore: "Để tìm hiểu thêm, vào [anoma.ly](site).",
    },
    about: {
      title: "Về OpenCode",
      body: "Mô tả OpenCode và các sản phẩm, bản dài và bản ngắn, sẵn sàng để sao chép.",
      boilerplate: {
        long: "OpenCode là tác nhân lập trình mã nguồn mở. Có ứng dụng desktop, giao diện terminal, ứng dụng điện thoại và SDK, và chạy với mô hình từ mọi nhà cung cấp, gồm Claude, GPT và Gemini. OpenCode dùng giấy phép MIT và do Anomaly làm ra. Có hơn 220.000 sao GitHub, hơn 1.000 người đóng góp, và hơn 22 triệu nhà phát triển dùng mỗi tháng.",
        short: "OpenCode là tác nhân lập trình mã nguồn mở của Anomaly, với ứng dụng desktop, terminal, điện thoại và SDK.",
      },
      products: {
        "opencode-console": {
          name: "OpenCode Console",
          long: "OpenCode Console là ứng dụng web nơi nhà phát triển và nhóm mua và quản lý quyền dùng mô hình AI cho OpenCode và các tác nhân lập trình khác. Có suy luận trả theo lượt cho mô hình frontier và mô hình trọng số mở, tính mỗi yêu cầu từ tín dụng trả trước, và thuê bao OpenCode Go. Nhóm có không gian làm việc với vai Member, Admin và Owner, hạn mức chi của không gian và của từng người, đăng nhập một lần với Okta, Microsoft Entra ID hoặc Google Workspace, và SCIM. Console hỗ trợ hơn 30 nhà cung cấp, nên nhóm có thể nối tài khoản nhà cung cấp họ đã có, và suy luận của Console là tùy chọn. Địa chỉ là opencode.ai/console.",
          short: "OpenCode Console là ứng dụng web của Anomaly cho quyền dùng mô hình AI trả theo lượt, thuê bao OpenCode Go và kiểm soát nhóm như ngân sách và đăng nhập một lần.",
        },
        "opencode-go": {
          name: "OpenCode Go",
          long: "OpenCode Go là thuê bao cho nhà phát triển muốn giá cố định mỗi tháng cho mô hình lập trình. Go giá 10 USD mỗi tháng, Go Plus giá 40 USD mỗi tháng với hạn mức cao hơn, và Go Teams giá 20 USD mỗi tháng cho mỗi thành viên. Mỗi gói gồm một bộ mô hình đã chọn, đã thử cho lập trình bằng agent. Hạn mức dùng là số tiền mỗi tháng cho từng mô hình, với hạn mức trượt 5 giờ và theo tuần bằng 20% và 50% hạn mức tháng. Người thuê bao có thể nạp thêm tín dụng, chuyển sang số dư trả theo lượt và hủy bất kỳ lúc nào. Go chạy với OpenCode và các agent khác. Địa chỉ là opencode.ai/console/go.",
          short: "OpenCode Go là thuê bao hàng tháng của Anomaly, cấp hạn mức dùng mỗi tháng trên một bộ mô hình lập trình đã chọn, từ 10 USD mỗi tháng.",
        },
        "opencode-data": {
          name: "OpenCode Data",
          long: "OpenCode Data là bảng công khai cho thấy nhà phát triển dùng mô hình AI nào trong OpenCode và tỷ lệ đó đổi ra sao theo thời gian. Có bảng xếp hạng mô hình dẫn đầu, lượng token, chi phí phiên và token, tỷ lệ cache, thị phần và phân theo quốc gia. Số liệu được gộp mỗi giờ, ngày và tuần theo UTC. Số người dùng và phiên là ước lượng, và chi phí dùng giá niêm yết từ danh mục mô hình OpenCode. Nhà báo có thể dẫn là OpenCode Data (opencode.ai/data) kèm thời điểm cập nhật trên trang.",
          short: "OpenCode Data là bảng công khai tại opencode.ai/data, xếp hạng mô hình AI theo mức dùng thật trong OpenCode, với token, chi phí và thị phần cập nhật mỗi giờ.",
        },
      },
    },
    facts: {
      title: "Nhìn nhanh",
      items: {
        "github-stars": { label: "Sao GitHub" },
        contributors: { label: "Người đóng góp" },
        "monthly-devs": { label: "Nhà phát triển mỗi tháng" },
        license: { label: "Giấy phép" },
        "first-release": { label: "Bản phát hành đầu" },
        "made-by": { label: "Làm bởi" },
      },
    },
    milestones: {
      title: "Cột mốc",
      items: {
        "first-release-v0-0-1": { date: "Tháng 4 2025", text: "Bản phát hành đầu, v0.0.1" },
        "1-million-downloads": { date: "Tháng 10 2025", text: "Hơn 1 triệu lượt tải" },
        "opencode-1-0": { date: "Tháng 10 2025", text: "OpenCode 1.0" },
        "desktop-app-ships": { date: "Tháng 12 2025", text: "Ứng dụng desktop ra mắt" },
        "10-million-downloads": { date: "Tháng 1 2026", text: "Hơn 10 triệu lượt tải" },
        "opencode-2-0": { date: "Tháng 9 2026", text: "OpenCode 2.0" },
        "220-000-github-stars": { date: "Tháng 11 2026", text: "Hơn 220.000 sao GitHub" },
      },
    },
    news: {
      title: "Bản phát hành mới",
      intro: "OpenCode phát hành thường xuyên. Đây là các bản mới nhất có tính năng mới.",
      changelog: { text: "Nhật ký đầy đủ" },
      feed: { text: "Nguồn RSS" },
    },
    media: {
      title: "Hình ảnh",
      intro: "Ảnh tĩnh và video ngắn của từng ứng dụng, ghi từ sản phẩm thật. Bạn có thể dùng khi viết về OpenCode.",
      note: "Mọi ảnh dùng giao diện tối. Ảnh tĩnh và poster là JPG tối đa 1920 × 1080, hoặc 1080 × 1350 khi dọc. Video là clip MP4 không tiếng.",
      products: {
        desktop: {
          name: "Desktop",
          items: {
            "locked-landscape": { title: "Phim Desktop" },
            "frame-1": { title: "Ảnh Desktop 1" },
            "frame-2": { title: "Ảnh Desktop 2" },
            "frame-3": { title: "Ảnh Desktop 3" },
            "frame-4": { title: "Ảnh Desktop 4" },
            "feature-1": { title: "Agent song song" },
            "feature-2": { title: "Xem trên trình duyệt" },
            "feature-3": { title: "Trên mọi thiết bị" },
            "locked-portrait": { title: "Phim Desktop, dọc" },
          },
        },
        terminal: {
          name: "Terminal",
          items: {
            "locked-landscape": { title: "Phim Terminal" },
            "frame-1": { title: "Ảnh Terminal 1" },
            "frame-2": { title: "Ảnh Terminal 2" },
            "frame-3": { title: "Ảnh Terminal 3" },
            "frame-4": { title: "Ảnh Terminal 4" },
            "feature-1": { title: "Nói bằng lời thường" },
            "feature-2": { title: "Duyệt việc được chạy" },
            "feature-3": { title: "Làm theo ý bạn" },
            "locked-portrait": { title: "Phim Terminal, dọc" },
          },
        },
        mobile: {
          name: "Mobile",
          items: {
            "locked-landscape": { title: "Phim Mobile" },
            "frame-1": { title: "Ảnh Mobile 1" },
            "frame-2": { title: "Ảnh Mobile 2" },
            "frame-3": { title: "Ảnh Mobile 3" },
            "feature-1": { title: "Giọng nói" },
            "feature-2": { title: "Phiên" },
            "feature-3": { title: "Kết quả" },
            "locked-portrait": { title: "Phim Mobile, dọc" },
          },
        },
        sdk: {
          name: "SDK",
          items: {
            "locked-landscape": { title: "Phim SDK" },
            "frame-1": { title: "Ảnh SDK 1" },
            "frame-2": { title: "Ảnh SDK 2" },
            "frame-3": { title: "Ảnh SDK 3" },
            "frame-4": { title: "Ảnh SDK 4" },
            "feature-1": { title: "Sửa CI từ mã" },
            "feature-2": { title: "Theo từng bước" },
            "feature-3": { title: "Xây công cụ riêng" },
            "locked-portrait": { title: "Phim SDK, dọc" },
          },
        },
      },
    },
    people: { title: "Người" },
    anomalyLogo: {
      title: "Logo Anomaly",
      body: "Dấu và chữ ký Anomaly, đen và trắng. PNG rộng 2048 px.",
      assets: {
        "mark-black": { name: "Dấu, đen" },
        "mark-white": { name: "Dấu, trắng" },
        "wordmark-black": { name: "Chữ ký, đen" },
        "wordmark-white": { name: "Chữ ký, trắng" },
      },
      all: { text: "Tải tất cả" },
    },
    coverage: { title: "Đưa tin" },
    brand: {
      title: "Thương hiệu",
      before: "Tải logo và chữ ký OpenCode trong một tệp ZIP. Để lấy từng tệp, biến thể và quy tắc dùng, vào ",
      link: { text: "trang Thương hiệu" },
      after: ".",
      usage: "Bạn có thể dùng các tệp này để viết về OpenCode. Không sửa chúng, và không ngụ ý OpenCode chứng thực công việc của bạn.",
      all: { text: "Tải mọi tài nguyên" },
    },
    product: {
      title: "Sản phẩm",
      items: {
        desktop: {
          name: "Desktop",
          body: "Chạy nhiều agent cùng lúc, mỗi agent một tab, trên macOS, Windows và Linux. Xem mọi thay đổi dạng diff và xem trước.",
        },
        terminal: {
          name: "Terminal",
          body: "Giao diện terminal chạy trong mọi shell, trình soạn thảo hoặc máy chủ từ xa. Xem từng sửa dạng diff và chọn lệnh nào được tự chạy.",
        },
        mobile: {
          name: "Mobile",
          body: "Ứng dụng OpenCode mới nhất. Gọi một phiên để nói với agent, rồi xem và duyệt thay đổi từ điện thoại, ở bất kỳ đâu.",
        },
        sdk: {
          name: "SDK",
          body: "Client TypeScript có kiểu cho script, job CI và công cụ của bạn. Tạo phiên, gửi prompt và phát mọi sự kiện khi chúng tới.",
        },
      },
    },
    contact: {
      title: "Liên hệ",
      items: {
        press: {
          title: "Báo chí",
          body: "Cho nhà báo và nhà phân tích. Chúng tôi chỉ trả lời yêu cầu từ báo chí.",
          links: { "press-anoma-ly": { text: "press@anoma.ly" } },
        },
        support: {
          title: "Hỗ trợ",
          body: "Để được giúp về OpenCode, mở một issue hoặc hỏi cộng đồng. Với câu hỏi tài khoản và thanh toán, gửi thư cho chúng tôi.",
          links: {
            "github-issues": { text: "Issue trên GitHub" },
            discord: { text: "Discord" },
            "help-anoma-ly": { text: "help@anoma.ly" },
          },
        },
        security: {
          title: "Bảo mật",
          body: "Báo một lỗ hổng qua GitHub. Nếu không ai trả lời trong 6 ngày làm việc, hãy gửi thư cho chúng tôi.",
          links: {
            "report-a-vulnerability": { text: "Báo một lỗ hổng" },
            "security-anoma-ly": { text: "security@anoma.ly" },
          },
        },
      },
    },
  },
  download: {
    title: "OpenCode | Tải cho macOS, Windows, Linux và điện thoại",
    description:
      "Tải OpenCode cho macOS, Windows và Linux, lấy ứng dụng iOS và Android, hoặc cài ứng dụng terminal bằng một lệnh. Miễn phí và mã nguồn mở.",
    desktop: {
      title: "Desktop",
      builds: {
        "darwin-aarch64-dmg": { platform: "macOS", label: "macOS (Apple Silicon)" },
        "darwin-x64-dmg": { platform: "macOS", label: "macOS (Intel)" },
        "windows-x64-nsis": { platform: "Windows", label: "Windows (x64)" },
        "windows-aarch64-nsis": { platform: "Windows", label: "Windows (ARM64)" },
        "linux-x64-deb": { platform: "Linux", label: "Linux (.deb, x64)" },
        "linux-aarch64-deb": { platform: "Linux", label: "Linux (.deb, ARM64)" },
        "linux-x64-rpm": { platform: "Linux", label: "Linux (.rpm, x64)" },
        "linux-aarch64-rpm": { platform: "Linux", label: "Linux (.rpm, ARM64)" },
        "linux-x64-appimage": { platform: "Linux", label: "Linux (AppImage, x64)" },
        "linux-aarch64-appimage": { platform: "Linux", label: "Linux (AppImage, ARM64)" },
      },
    },
    mobile: {
      title: "Mobile",
      stores: {
        "apple-testflight": { platform: "iOS", label: "Apple TestFlight", device: "iPhone" },
        "google-play": { platform: "Android", label: "Google Play", device: "Android" },
      },
    },
    terminal: {
      title: "Terminal",
      installs: {
        curl: { name: "Script" },
        npm: { name: "npm" },
        bun: { name: "Bun" },
        brew: { name: "Homebrew" },
        paru: { name: "AUR" },
      },
    },
    extensions: {
      title: "Tiện ích",
      items: {
        "vs-code": { label: "VS Code" },
        cursor: { label: "Cursor" },
        zed: { label: "Zed" },
        windsurf: { label: "Windsurf" },
        vscodium: { label: "VSCodium" },
      },
    },
    actions: { download: "Tải xuống", install: "Cài đặt" },
  },
  productDownloads: {
    terminal: {
      commands: {
        curl: { name: "Script" },
        npm: { name: "npm" },
        bun: { name: "Bun" },
        brew: { name: "Homebrew" },
        paru: { name: "AUR" },
      },
    },
    sdk: { more: { label: "Đọc tài liệu SDK" } },
    mini: {
      lead: "Mini đi cùng CLI OpenCode. Cài bằng một trong các cách sau, rồi chạy opencode mini.",
      commands: {
        curl: { name: "Script" },
        npm: { name: "npm" },
        bun: { name: "Bun" },
        brew: { name: "Homebrew" },
        paru: { name: "AUR" },
      },
    },
  },
  pair: {
    title: "Kết nối điện thoại",
    cardTitle: "Ghép điện thoại bằng một lệnh",
    intro: "OpenCode Mobile là điều khiển từ xa cho OpenCode trên máy tính của bạn. Phiên vẫn chạy ở đó. Ứng dụng hiện chúng và để bạn điều hướng.",
    steps: {
      "get-the-app": {
        title: "Lấy ứng dụng",
        body: "Cài bản beta OpenCode trên iPhone từ TestFlight, hoặc ứng dụng trên điện thoại Android.",
      },
      "run-this-on-your-computer": {
        title: "Chạy lệnh này trên máy tính",
        body: "Lệnh in một liên kết dùng một lần và một mã QR. Chúng dùng được một lần và hết hạn sau 5 phút.",
      },
      "scan-the-code": {
        title: "Quét mã",
        body: "Quét mã QR bằng ứng dụng, hoặc dán liên kết. Các phiên gần đây trên máy tính sẽ mở trên điện thoại.",
      },
    },
    note: "--remote nối qua một địa chỉ OpenTunnel, nên chạy được từ mọi mạng. Trên cùng Wi-Fi, chạy opencode service set hostname 0.0.0.0 một lần, rồi opencode pair.",
    facts: [
      "Ghép nối chạy từ mọi mạng, vì --remote nối qua một địa chỉ OpenTunnel.",
      "Liên kết và mã dùng được một lần và hết hạn sau 5 phút.",
      "Hãy để máy tính bật, vì agent chạy ở đó chứ không chạy trên điện thoại.",
      "Trên cùng Wi-Fi, chạy opencode service set hostname 0.0.0.0 một lần, rồi opencode pair.",
    ],
  },
  announcements: {
    "create-install-and-share-desktop-plugins": {
      text: "Tạo, cài và chia sẻ plugin desktop.",
      link: "Xem có gì mới trong 2.2",
    },
    "desktop-terminals-now-survive-restarts": {
      text: "Terminal trên desktop giờ giữ được qua lần khởi động lại.",
      link: "Xem v2.2.4",
    },
    "agents-can-now-generate-images": {
      text: "Agent giờ có thể tạo ảnh.",
      link: "Xem v2.2.1",
    },
    "steer-your-sessions-from-your-phone": {
      text: "Điều hướng phiên từ điện thoại.",
      link: "Làm quen OpenCode Mobile",
    },
    "a-refreshed-desktop-app": {
      text: "Ứng dụng desktop được làm mới.",
      link: "Xem có gì mới trong 2.2",
    },
  },
} satisfies ContentOverlay
