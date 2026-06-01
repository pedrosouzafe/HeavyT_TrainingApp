export type Exercise = {
    id: string;
    name: string;
    description: string;
    sets: number;
    reps: string;
    youtubeId: string;
};

export type Workout = {
    id: string;
    name: string;
    category: "peito" | "costas" | "abdomen" | "custom";
    categoryLabel: string;
    exercises: Exercise[];
};

export const workouts: Workout[] = [
    {
        id: "treino-a",
        name: "Treino A",
        category: "peito",
        categoryLabel: "Peito • Tríceps • Ombro",
        exercises: [
            {
                id: "supino-reto",
                name: "Supino Reto",
                description:
                    "Deite no banco com os pés apoiados no chão. Segure a barra na largura dos ombros, desça até o peito de forma controlada e empurre de volta para cima sem travar os cotovelos.",
                sets: 4,
                reps: "8–12",
                youtubeId: "SCVCLChPQEs",
            },
            {
                id: "supino-inclinado",
                name: "Supino Inclinado com Halteres",
                description:
                    "No banco inclinado a 30–45°, segure os halteres acima do peito superior. Desça abrindo os cotovelos até 90° e empurre de volta, focando na parte superior do peitoral.",
                sets: 3,
                reps: "10–12",
                youtubeId: "8iPEnn-ltC8",
            },
            {
                id: "crucifixo",
                name: "Crucifixo com Halteres",
                description:
                    "Deitado no banco, segure os halteres acima do peito com cotovelos levemente flexionados. Abra os braços em arco controlado e retorne à posição inicial.",
                sets: 3,
                reps: "12–15",
                youtubeId: "eozdVDA78K0",
            },
            {
                id: "triceps-polia",
                name: "Tríceps na Polia",
                description:
                    "Fique de pé em frente à polia alta. Segure a corda ou barra, cotovelos fixos ao corpo, estenda os braços para baixo até a extensão completa. Volte lentamente.",
                sets: 3,
                reps: "12–15",
                youtubeId: "kiuVA0gs3EI",
            },
            {
                id: "triceps-testa",
                name: "Tríceps Testa",
                description:
                    "Deitado no banco, segure a barra com pegada fechada acima do rosto. Flexione os cotovelos trazendo a barra até a testa e estenda de volta. Mantenha os cotovelos apontados para cima.",
                sets: 3,
                reps: "10–12",
                youtubeId: "d_KZxkY_0cM",
            },
            {
                id: "desenvolvimento-ombro",
                name: "Desenvolvimento com Halteres",
                description:
                    "Sentado ou em pé, segure os halteres na altura dos ombros. Empurre acima da cabeça até quase travar os cotovelos e desça de forma controlada.",
                sets: 3,
                reps: "10–12",
                youtubeId: "qEwKCR5JCog",
            },
            {
                id: "elevacao-lateral",
                name: "Elevação Lateral",
                description:
                    "Em pé, segure os halteres ao lado do corpo. Eleve os braços até a altura dos ombros com cotovelos levemente flexionados. Desça devagar para máxima ativação do deltoide lateral.",
                sets: 3,
                reps: "12–15",
                youtubeId: "3VcKaXpzqRo",
            },
        ],
    },
    {
        id: "treino-b",
        name: "Treino B",
        category: "costas",
        categoryLabel: "Costas • Bíceps",
        exercises: [
            {
                id: "puxada-frente",
                name: "Puxada Frontal",
                description:
                    "Sentado na máquina, segure a barra acima da cabeça com pegada pronada. Puxe a barra até a altura do queixo contraindo as costas, depois retorne lentamente.",
                sets: 4,
                reps: "8–12",
                youtubeId: "CAwf7n6Luuc",
            },
            {
                id: "puxada-neutra",
                name: "Puxada Neutra (Pegada Paralela)",
                description:
                    "Na polia alta com pegada neutra (palmas voltadas entre si). Puxe até o peito mantendo o tronco levemente inclinado. Essa pegada ativa mais o bíceps e a parte inferior do latíssimo.",
                sets: 3,
                reps: "10–12",
                youtubeId: "1To_G3cDPaM",
            },
            {
                id: "remada-curvada",
                name: "Remada Curvada",
                description:
                    "Com o tronco inclinado e as costas retas, segure a barra e puxe até o abdômen. Mantenha os cotovelos próximos ao corpo durante o movimento.",
                sets: 4,
                reps: "8–10",
                youtubeId: "G8l_8chR5BE",
            },
            {
                id: "remada-maquina",
                name: "Remada na Máquina",
                description:
                    "Sentado na máquina de remada, segure as alças e puxe até o abdômen com as costas retas. Foque em contrair as escápulas ao final do movimento antes de retornar.",
                sets: 3,
                reps: "10–12",
                youtubeId: "GZbfZ033f74",
            },
            {
                id: "rosca-direta",
                name: "Rosca Direta com Barra",
                description:
                    "Em pé, segure a barra com pegada supinada. Flexione os cotovelos levando a barra até o nível dos ombros sem mover o tronco. Desça devagar.",
                sets: 3,
                reps: "10–12",
                youtubeId: "kwG2ipFRgfo",
            },
            {
                id: "rosca-martelo",
                name: "Rosca Martelo",
                description:
                    "Em pé ou sentado, segure os halteres com pegada neutra (polegar para cima). Flexione o cotovelo sem girar o pulso, levando o halter até o ombro. Trabalha o braquial e o bíceps.",
                sets: 3,
                reps: "10–12",
                youtubeId: "TwD-YGVP4Bk",
            },
            {
                id: "rosca-concentrada",
                name: "Rosca Concentrada",
                description:
                    "Sentado, apoie o cotovelo na parte interna da coxa. Flexione o braço levando o halter até o ombro e controle a descida para máxima contração do bíceps.",
                sets: 3,
                reps: "12–15",
                youtubeId: "0AUGkch3tzc",
            },
        ],
    },
    {
        id: "treino-c",
        name: "Treino C",
        category: "abdomen",
        categoryLabel: "Abdômen • Core",
        exercises: [
            {
                id: "prancha",
                name: "Prancha Isométrica",
                description:
                    "Apoie os antebraços e os pés no chão, mantendo o corpo reto como uma tábua. Contraia o abdômen, o glúteo e não deixe o quadril cair.",
                sets: 3,
                reps: "30–60 seg",
                youtubeId: "ASdvN_XEl_c",
            },
            {
                id: "prancha-lateral",
                name: "Prancha Lateral",
                description:
                    "Apoie um antebraço e a lateral do pé, erga o quadril em linha reta com o corpo. Mantenha a contração do core e do glúteo durante todo o tempo.",
                sets: 3,
                reps: "20–40 seg cada lado",
                youtubeId: "K2iECBmBmEo",
            },
            {
                id: "abdominal-infra",
                name: "Elevação de Pernas",
                description:
                    "Deitado no chão, braços ao lado do corpo ou abaixo do lombar. Eleve as pernas a 90° sem tirar o lombar do chão e desça de forma controlada.",
                sets: 3,
                reps: "12–15",
                youtubeId: "l4kQd9eWclE",
            },
            {
                id: "crunch",
                name: "Crunch Abdominal",
                description:
                    "Deitado com os joelhos flexionados, mãos atrás da cabeça. Suba apenas o busto do chão contraindo o abdômen, sem puxar o pescoço.",
                sets: 3,
                reps: "15–20",
                youtubeId: "MKmrqcoCZ-M",
            },
            {
                id: "russian-twist",
                name: "Russian Twist",
                description:
                    "Sentado com o tronco inclinado a 45°, pés levantados. Gire o tronco de um lado para o outro segurando um peso ou juntando as mãos. Foca nos oblíquos.",
                sets: 3,
                reps: "20 alternadas",
                youtubeId: "wkD8rjkodUI",
            },
            {
                id: "bicicleta",
                name: "Abdominal Bicicleta",
                description:
                    "Deitado, mãos atrás da cabeça. Alterne cotovelo direito com joelho esquerdo e vice-versa em movimento de pedalada, sem apoiar os pés no chão.",
                sets: 3,
                reps: "20 alternadas",
                youtubeId: "9FGilxCbdz8",
            },
            {
                id: "dead-bug",
                name: "Dead Bug",
                description:
                    "Deitado, braços estendidos ao teto e joelhos a 90°. Abaixe simultaneamente o braço direito e a perna esquerda até quase tocar o chão. Retorne e alterne. Lombar colado ao chão o tempo todo.",
                sets: 3,
                reps: "10 alternadas",
                youtubeId: "g_BYB0R-4Ws",
            },
        ],
    },
];

export const categoryColors: Record<string, string> = {
    peito: "#ff3b3b",
    costas: "#3b8fff",
    abdomen: "#ff9f3b",
    custom: "#8B5CF6",
};
