import { SVGProps } from "react";
import clsx from "clsx";

export function ZestiiLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      width="220"
      height="87"
      fill="none"
      viewBox="0 0 220 87"
      className={clsx("group", props.className)}
      aria-labelledby="zestii-logo-title"
    >
      <title id="zestii-logo-title">Zestii</title>
      <defs>
        <mask
          id="mask0_zestii"
          style={{ maskType: "alpha" }}
          width="302"
          height="118"
          x="-5"
          y="-31"
          maskUnits="userSpaceOnUse"
        >
          <g className="transition-transform duration-500 ease-in-out group-hover:translate-y-[80%]">
            <path
              fill="currentColor"
              d="M45.3-31C24.9-31.7 15.9-26.6 0-16.4V87h342V-16.5l-4 1.7A74 74 0 0 1 297.3-7c-11.9-.3-24.7-5.7-38-11.3-14-5.9-28.6-12-43-12.6-20.4-.9-29.4 4.2-45.3 14.4l-4 1.7A74 74 0 0 1 126.3-7c-11.9-.3-24.7-5.7-38-11.3-14-5.9-28.6-12-43-12.6Z"
            ></path>
          </g>
        </mask>
      </defs>
      <g mask="url(#mask0_zestii)">
        <text
          x="10"
          y="65"
          fill="currentColor"
          fontSize="72"
          fontWeight="900"
          fontFamily="var(--font-alpino)"
          style={{ textTransform: "lowercase" }}
        >
          zestii
        </text>
      </g>
    </svg>
  );
}
