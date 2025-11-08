import { Image, type ImageProps } from "@chakra-ui/react";
import bullsEye from "../assets/bullseye.png";
import meh from "../assets/meh.png";
import thumbsUp from "../assets/thumbsup.png";

interface Props {
  rating: number;
}

function Emoji({ rating }: Props) {
  if (rating < 3) return null;
  const emojiMap: { [key: number]: ImageProps } = {
    3: { src: meh, alt: "meh" },
    4: { src: thumbsUp, alt: "recommended" },
    5: { src: bullsEye, alt: "exceptional" },
  };

  return <Image {...emojiMap[rating]} boxSize="25px" marginTop={1} />;
}

export default Emoji;
