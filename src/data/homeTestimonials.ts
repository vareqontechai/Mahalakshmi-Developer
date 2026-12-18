
interface TestimonialVideo {
  src: string;
  poster?: string;
  aspect: string;
}

interface TestimonialPhoto {
  src: string;
  name: string;
  project?: string;
}

export const homeTestimonials: {
  video: TestimonialVideo | null;
  photos: TestimonialPhoto[];
} = {
  video: {
    src: "/videos/TestiV1.mp4",
    aspect: "9 / 16",
  },

  photos: [
    {
      src: "/images/Testi1.jpeg",
      name: "Happy Customer",
    },
    {
      src: "/images/Testi2.jpeg",
      name: "Happy Customer",
    },
  ],
};
