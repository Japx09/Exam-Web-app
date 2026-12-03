export interface PreOralGradeRecord {
  studentId: string
  fullName: string
  classList: 'BSIT 2-A' | 'BSIT 2-B'
  section: string
  grade: number | null // null or 0 => INC
}

export const preOralGrades: PreOralGradeRecord[] = [
  // BSIT 2-A (23 students)
  { studentId: '20250249', fullName: 'Arriola, Adrian James', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 93 },
  { studentId: '20250699', fullName: 'Cuison, Patrick Reniel', classList: 'BSIT 2-A', section: 'BSIT 4A', grade: 91 },
  { studentId: '20250279', fullName: 'Diosoy, Vincent Jay', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250738', fullName: 'Galan, Jan Mark', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 89 },
  { studentId: '20250634', fullName: 'Garsula, Polo James', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20260935', fullName: 'Genilla, Ariel', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250570', fullName: 'Lomocso, Adrian', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250540', fullName: 'Maquiling, Ric Joseph', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250534', fullName: 'Martir, Lander Keith', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250119', fullName: 'Padriquel, Xian Daniel', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: null },
  { studentId: '20250633', fullName: 'Rodilla, Ken Angelo', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: null },
  { studentId: '20250532', fullName: 'Rufin, Jan Rodmel', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: null },
  { studentId: '20231850', fullName: 'Sebala, Jason', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20260963', fullName: 'Sievers, Kevin', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: null },
  { studentId: '20250497', fullName: 'Tamon, John Jacob', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 92 },
  { studentId: '20178605', fullName: 'Alsado, Kean Rose', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250309', fullName: 'Domo, Sherlyn Princess', classList: 'BSIT 2-A', section: 'BSIT 1B', grade: 91 },
  { studentId: '20250813', fullName: 'Gonzales, Chris John', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },
  { studentId: '20245400', fullName: 'Grande, Althea Kassandra', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 92 },
  { studentId: '20250576', fullName: 'Pandis, Rodeliza', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 91 },
  { studentId: '20250588', fullName: 'Sian, Lilian Paula Marie', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 91 },
  { studentId: '20250798', fullName: 'Villanueva, Junila Althea', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 89 },
  { studentId: '20260960', fullName: 'Samar, Michael Adrian', classList: 'BSIT 2-A', section: 'BSIT 2A', grade: 90 },

  // BSIT 2-B (25 students)
  { studentId: '20178603', fullName: 'Acuyan, Prince Philip', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 93 },
  { studentId: '20250484', fullName: 'Alanza, James Collin', classList: 'BSIT 2-B', section: 'BSIT 1A', grade: 92 },
  { studentId: '20260965', fullName: 'Basoy, Trixie Laurence', classList: 'BSIT 2-B', section: 'BSIT 3B', grade: 91 },
  { studentId: '20250447', fullName: 'Caligner, Earl Allen', classList: 'BSIT 2-B', section: 'BSIT 2A', grade: 90 },
  { studentId: '20250672', fullName: 'Camangyan, Jundel', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20260910', fullName: 'Cardiente, Kirk Liam', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250160', fullName: 'Copiado, Renel', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 91 },
  { studentId: '20250542', fullName: 'Estaniel, John Rico', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250446', fullName: 'Figueroa, Louie Deane', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 91 },
  { studentId: '20250293', fullName: 'Gape, Vince Andrei', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250538', fullName: 'Generosa, Von Ryan', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250695', fullName: 'Magbato, Jonel', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250476', fullName: 'Millarez, Jesnar', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250732', fullName: 'Rabino, John Roland', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 91 },
  { studentId: '20250698', fullName: 'Reyes, Spincer', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 91 },
  { studentId: '20231222', fullName: 'Saraza, Fairy Vincent', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250741', fullName: 'Sian, Robert Ashton', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: null },
  { studentId: '20260928', fullName: 'Sopio, Vincent Jr.', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20232630', fullName: 'Talanquines, James Patrick', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250689', fullName: 'Villafranca, Symon Edrich', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20250326', fullName: 'Allosa, Irich Joy', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20260681', fullName: 'Gamosaran, Ma. Daisy', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20220189', fullName: 'Lomocso, Angelica', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 91 },
  { studentId: '20250343', fullName: 'Montejar, Lovelyn', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 },
  { studentId: '20260913', fullName: 'Tagaygay, Herelie Jean', classList: 'BSIT 2-B', section: 'BSIT 2B', grade: 90 }
]
