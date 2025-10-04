import {
  gender_cast_icon,
  gender_female_icon,
  gender_herm_icon,
  gender_male_icon,
  goat_fever,
  goat_flu,
  goat_poop,
  size_1_icon,
  size_2_icon,
  size_3_icon,
  size_4_icon,
} from '../../utilities/images';

export const Gender = [
  {
    id: 1,
    name: 'tag_animal.gender_male_title',
    image: gender_male_icon,
    type: 'male',
  },
  {
    id: 2,
    name: 'tag_animal.gender_female_title',
    image: gender_female_icon,
    type: 'female',
  },
  {
    id: 3,
    name: 'tag_animal.gender_cast_title',
    image: gender_cast_icon,
    type: 'cast',
  },
  {
    id: 4,
    name: 'tag_animal.gender_herm_title',
    image: gender_herm_icon,
    type: 'herm',
  },
];

export const animalShape = [
  {
    id: 1,
    image: size_1_icon,
    type: '1',
  },
  {
    id: 2,
    image: size_2_icon,
    type: '2',
  },
  {
    id: 3,
    image: size_3_icon,
    type: '3',
  },
  {
    id: 4,
    image: size_4_icon,
    type: '4',
  },
];

export const ageData = [
  {
    id: 1,
    name: '6 - 12',
    image: require('../../assets/images/teeth/no-teeth.png'),
    count: 0,
    type: '6 - 12',
  },
  {
    id: 2,
    name: '12 - 24',
    image: require('../../assets/images/teeth/2-teeth.png'),
    count: 0,
    type: '12 - 24',
  },
  {
    id: 3,
    name: '24 - 36',
    image: require('../../assets/images/teeth/4-teeth.png'),
    count: 0,
    type: '24 - 36',
  },
  {
    id: 4,
    name: '36 +',
    image: require('../../assets/images/teeth/6-teeth.png'),
    count: 0,
    type: '36 +',
  },
];
export const diseaseData = [
  {
    id: 0,
    image: goat_flu,
    name: 'نزله',
    type: 'نزله',
  },
  {
    id: 1,
    image: goat_fever,
    name: 'بخار',
    type: 'بخار',
  },
  {
    id: 2,
    image: goat_poop,
    name: 'پاخانے میں خون کا آنا',
    type: 'پاخانے میں خون کا آنا',
  },
];
