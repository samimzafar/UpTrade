import { BuffaloBreedImages, CowBreedImages, GoatBreedImages, SheepBreedImages } from "../assets/images";

export const animalBreedDataArray = [
    {
        "id": "1",
        "title": "Goats",
        "slug": "goat",
        "breeds": [
            {
                "id": "5",
                "at_id": "1",
                "breed": "Rajanpuri",
                "breed_urdu": "راجن پوری",
                "description": "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
                "image":GoatBreedImages.rajanpuri,
                "status": "1"
            },
            {
                "id": "13",
                "at_id": "1",
                "breed": "Barbari",
                "breed_urdu": "بربری",
                "description": "",
                "image":GoatBreedImages.barbari,
                "status": "1"
            },
            {
                "id": "14",
                "at_id": "1",
                "breed": "Kamori",
                "breed_urdu": "کاموری",
                "description": "",
                "image": GoatBreedImages.kamori,
                "status": "1"
            },
            {
                "id": "15",
                "at_id": "1",
                "breed": "Pateri",
                "breed_urdu": "پتری",
                "description": "",
                "image": GoatBreedImages.pateri,
                "status": "1"
            },
            {
                "id": "16",
                "at_id": "1",
                "breed": "Sindh Desi",
                "breed_urdu": "سندھ دیسی",
                "description": "",
                "image": GoatBreedImages.sindhDesi,
                "status": "1"
            },
            {
                "id": "26",
                "at_id": "1",
                "breed": "Beetal",
                "breed_urdu": "بیٹل",
                "description": "Long legged breed from Punjab",
                "image": GoatBreedImages.beetal,
                "status": "1"
            }
        ]
    },
    {
        "id": "2",
        "title": "Sheep",
        "slug": "sheep",
        "breeds": [
            {
                "id": "37",
                "at_id": "2",
                "breed": "Kajli",
                "breed_urdu": "کاجلی",
                "description": "",
                "image": SheepBreedImages.kajli,
                "status": "1"
            },
            {
                "id": "38",
                "at_id": "2",
                "breed": "Cholistani",
                "breed_urdu": "Cholistani",
                "description": "Added a new Sheep breed named Cholistani",
                "image": null,
                "status": "1"
            }
        ]
    },
    {
        "id": "3",
        "title": "Cows",
        "slug": "cow",
        "breeds": [
            {
                "id": "34",
                "at_id": "3",
                "breed": "Sahiwal",
                "breed_urdu": "ساہیوال",
                "description": "",
                "image": CowBreedImages.sahiwal,
                "status": "1"
            },
            {
                "id": "35",
                "at_id": "3",
                "breed": "Chilistani",
                "breed_urdu": "چولستانی",
                "description": "",
                "image":CowBreedImages.chilistani,
                "status": "1"
            }
        ]
    },
    {
        "id": "4",
        "title": "Buffalos",
        "slug": "buffalo",
        "breeds": [
            {
                "id": "36",
                "at_id": "4",
                "breed": "Neeli Ravi",
                "breed_urdu": "نیلی",
                "description": "",
                "image": BuffaloBreedImages.neeliRavi,
                "status": "1"
            }
        ]
    }
];
