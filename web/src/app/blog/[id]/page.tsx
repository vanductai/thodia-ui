import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, fmtNum } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const post = BLOG_POSTS.find(p => p.id === id);
  if (!post) notFound();

  // Related posts (same category, different id)
  const related = BLOG_POSTS.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <div className="flex-1 overflow-y-auto bg-bg flex justify-center w-full">
      <div className="w-full max-w-[1130px] bg-bg min-h-full border-x border-border flex flex-col font-sans">
      {/* Breadcrumb Bar */}
      <div className="px-7 py-3.5 bg-surface border-b border-border text-[12px] text-text-2 flex items-center gap-1.5">
        <Link href="/blog" className="hover:text-text-main transition-colors decoration-transparent">
          Blog & Tin tức
        </Link>
        <span className="text-text-3">/</span>
        <span className="text-text-main font-medium">{post.category}</span>
      </div>

      <article className="max-w-[720px] mx-auto px-7 py-8">
        {/* Category Header */}
        <div className="font-mono text-[10px] text-accent font-bold tracking-[1.2px] mb-3 uppercase">
          {post.category}
        </div>

        {/* Title */}
        <h1 className="m-0 text-[32px] md:text-[36px] font-bold text-text-main tracking-[-0.8px] leading-[1.2] mb-3.5">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="m-0 text-[16px] md:text-[17px] text-text-2 leading-[1.6] mb-5">
          {post.excerpt}
        </p>

        {/* Author / Metadata Row */}
        <div className="flex items-center gap-3.5 py-5 border-y border-border my-6">
          <span className="w-11 h-11 rounded-full bg-text-main text-surface flex items-center justify-center font-bold text-[16px] shrink-0">
            {post.authorAvatar}
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-[14px] font-semibold text-text-main">
              {post.author}
            </div>
            <div className="text-[12px] text-text-2 mt-0.5">
              {post.publishedAt} · {post.readTime} phút đọc · {fmtNum(post.views)} views
            </div>
          </div>
          <button className="px-3.5 py-1.5 border border-border-strong bg-surface text-text-main font-semibold text-[12px] rounded-md hover:bg-bg transition-colors cursor-pointer">
            + Theo dõi
          </button>
        </div>

        {/* Big Cover */}
        <div className="h-[260px] md:h-[320px] rounded-lg mb-6" style={{ background: post.cover }} />

        {/* Body content */}
        <div className="text-[15px] md:text-[16px] text-text-main leading-[1.8] space-y-4 font-sans">
          <p>
            Theo dữ liệu cập nhật từ hệ thống Thodia, trong tháng 5/2026 thị trường BĐS ghi nhận những biến động đáng chú ý ở nhiều phân khúc. Sự dịch chuyển từ nhu cầu sở hữu sang nhu cầu khai thác giá trị sử dụng thực tế đang thúc đẩy mạnh mẽ hoạt động thuê và cho thuê.
          </p>
          <h2 className="text-[20px] md:text-[22px] font-bold tracking-[-0.3px] mt-8 mb-3.5 text-text-main">
            Nguyên nhân và phân tích xu hướng
          </h2>
          <p>
            Nguồn cung chất lượng cao tiếp tục khan hiếm do các rào cản pháp lý của dự án mới chưa được tháo gỡ hoàn toàn, trong khi dòng vốn đầu tư có xu hướng thận trọng hơn. Điều này khiến cho các khách hàng cá nhân và doanh nghiệp ưu tiên các giải pháp an toàn về mặt thanh khoản.
          </p>
          <ul className="list-disc pl-6 space-y-1.5 my-3.5">
            <li>Nhu cầu thuê văn phòng và căn hộ dịch vụ tăng 18% so với cùng kỳ.</li>
            <li>Các doanh nghiệp F&B ưu tiên mở rộng ở vị trí trong ngõ/hẻm hoặc hub ẩm thực thay vì mặt tiền đắt đỏ.</li>
            <li>Thị trường ghi nhận lượng lớn khách hàng quan tâm đến các sản phẩm có pháp lý chuẩn và có thể khai thác dòng tiền ngay.</li>
          </ul>
          <p>
            Dự báo trong các quý tiếp theo của năm 2026, mặt bằng giá thuê sẽ tiếp tục duy trì đà tăng nhẹ từ 3-5%, trước khi các dự án mới hoàn thiện và đi vào bàn giao chính thức cuối năm.
          </p>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <div className="bg-[#FAF9F6] border-t border-border px-7 py-8">
          <div className="max-w-[720px] mx-auto">
            <h3 className="m-0 mb-4.5 text-[18px] font-bold text-text-main">
              Bài viết liên quan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map(p => {
                const ownerColor = p.owner === "platform" ? "var(--accent)" : p.owner === "merchant" ? "var(--brand-purple)" : "var(--success)";
                return (
                  <Link
                    href={`/blog/${p.id}`}
                    key={p.id}
                    className="bg-surface border border-border rounded-lg overflow-hidden cursor-pointer hover:border-border-strong hover:shadow-hover transition-all duration-150 decoration-transparent flex flex-col"
                  >
                    <div className="h-[100px] relative" style={{ background: p.cover }}>
                      <span
                        className="absolute top-2 left-2 px-1.5 py-0.5 rounded-[3px] bg-white/95 font-mono text-[8px] font-bold tracking-[0.6px]"
                        style={{ color: ownerColor }}
                      >
                        {p.owner.toUpperCase()}
                      </span>
                    </div>
                    <div className="p-3 flex-1 flex flex-col">
                      <div className="font-mono text-[9px] text-accent font-bold tracking-[0.8px] mb-1 uppercase">
                        {p.category}
                      </div>
                      <h4 className="m-0 text-[13px] font-bold text-text-main leading-[1.3] mb-1 line-clamp-2">
                        {p.title}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-auto text-[10px] text-text-3">
                        <span className="text-text-2 font-medium truncate">{p.author}</span>
                        <span>·</span>
                        <span>{p.readTime} phút</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
