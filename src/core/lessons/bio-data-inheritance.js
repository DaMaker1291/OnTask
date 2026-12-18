/* Edexcel IGCSE Biology 4BI1 course, data file 7: Section 3 Inheritance and variation. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskBioParts = root.OnTaskBioParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskBioParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'inheritance-basics', sec: 'inheritance', sp: ['3.14', '3.15'], diff: 'core',
      title: 'Genes, alleles and inheritance basics',
      summary: 'Use chromosomes, genes, alleles and the language of genotype and phenotype correctly in exam answers.',
      teach: 'The nucleus of a body cell contains chromosomes. Each chromosome carries many genes, and a gene is a short section of DNA that codes for a protein and therefore controls a characteristic. Because chromosomes come in pairs (one from each parent), a gene has two copies in a diploid cell. Different versions of the same gene are called alleles. If the two alleles are the same, the organism is homozygous; if they are different, it is heterozygous. Genotype means the alleles an organism has, while phenotype means the visible or measurable characteristics that result. A dominant allele is always expressed when present, even with one copy; a recessive allele is only expressed when both copies are recessive. Exam answers should name the alleles clearly, for example A for the dominant allele and a for the recessive allele.',
      examples: [
        'A pea plant has genotype Tt for height, where T is tall and t is short. Step 1 the two alleles are different, so the plant is heterozygous. Step 2 T is dominant, so the phenotype is tall. Step 3 the plant can make two types of gamete: T or t.',
        'A student writes that a gene is the same thing as an allele. Step 1 a gene is the section of DNA that codes for a characteristic. Step 2 an allele is one particular version of that gene. Step 3 eye colour has a gene, while brown-eye and blue-eye versions are alleles.',
        'Two brown-eyed parents have a blue-eyed child. Step 1 blue eyes must be recessive, so the child is homozygous recessive. Step 2 each parent gave one recessive allele, so both parents must be heterozygous. Step 3 the parents show the dominant brown phenotype but carry the hidden recessive allele.'
      ],
      terms: [
        ['gene', 'A short section of DNA that codes for a protein and controls a characteristic.', 'genes'],
        ['allele', 'A different version of the same gene.', 'alleles'],
        ['genotype', 'The combination of alleles that an organism has for a characteristic.', 'genetic make-up'],
        ['phenotype', 'The visible or measurable characteristic of an organism resulting from genotype and environment.', '']
      ],
      facts: [
        ['What is the relationship between a gene and DNA?', 'a gene is a short section of DNA;a gene is a section of DNA;section of DNA', 'A gene is a short section of DNA that codes for a protein.', 'Think of a gene as a section of the DNA molecule.'],
        ['What are different versions of the same gene called?', 'alleles;allele', 'Different versions of the same gene are called alleles.', 'They start with the letter a.'],
        ['If an organism has two identical alleles for a gene, what term describes it?', 'homozygous;homozygote', 'Homozygous means the two alleles are the same.', 'Homo means same.'],
        ['What is shown by the phenotype of an organism?', 'the visible or measurable characteristic;visible or measurable characteristic;its characteristics', 'Phenotype means the visible or measurable characteristics of an organism.', 'The phenotype is what you can observe.']
      ],
      calcs: [
        ['A human body cell has 46 chromosomes. How many homologous chromosome pairs are there?', 23, 'pairs', 0.001, '23', 'The chromosomes are in pairs, so 46 / 2 = 23 pairs.', 'A homologous pair is one chromosome from each parent.'],
        ['In a monohybrid cross, 3/4 of the offspring are expected to show the dominant phenotype. If there are 80 offspring, how many are expected to show the dominant phenotype?', 60, 'offspring', 0.01, '60', 'Number = 3/4 x 80 = 60 offspring.', 'Divide 80 by 4 to get one quarter, then multiply by 3.']
      ],
      choice: ['Which statement correctly describes a dominant allele?', ['It is expressed in the phenotype when at least one copy is present.', 'It is only expressed when two copies are present.', 'It is always the more common allele in a population.', 'It is a section of DNA that codes for a protein.'], 0, 'A dominant allele is expressed when present, even if only one copy is there. Being common or being a section of DNA does not define dominance.', 'Dominance is about expression in the phenotype, not about how common the allele is.'],
      written: ['Explain the difference between a gene and an allele, and between genotype and phenotype. (4 marks)', [
        ['a gene is a section of DNA coding for a protein or characteristic', ['gene is a section of DNA', 'codes for a protein', 'codes for a characteristic']],
        ['an allele is a different version of the same gene', ['different version', 'allele is a version', 'versions of the same gene']],
        ['genotype is the combination of alleles an organism has', ['combination of alleles', 'alleles an organism has', 'genetic make-up']],
        ['phenotype is the visible or measurable characteristic', ['visible', 'measurable', 'characteristics']],
        ['phenotype depends on genotype and environment', ['environment', 'genotype and environment']]
      ], 4, 'A gene is a section of DNA that codes for a protein and controls a characteristic. An allele is a different version of the same gene. Genotype is the combination of alleles an organism has, while phenotype is the visible or measurable characteristic of the organism. Phenotype depends on genotype and the environment.', 'Use the words gene, allele, genotype and phenotype in separate sentences.', 'Gene = section of DNA; allele = version of DNA; genotype = alleles; phenotype = characteristic.'],
      recap: 'Genes are sections of DNA, alleles are versions of a gene, genotype is the allele combination and phenotype is the characteristic shown.'
    },
    {
      id: 'dna-structure', sec: 'inheritance', sp: ['3.16B', '3.17B'], diff: 'stretch',
      title: 'DNA structure and RNA',
      summary: 'Describe nucleotides, the double helix, complementary base pairing and how RNA differs from DNA.',
      teach: 'DNA is a polymer made of nucleotide units. Each nucleotide has a sugar called deoxyribose, a phosphate group and one base. The bases are adenine (A), thymine (T), cytosine (C) and guanine (G). Two strands twist around each other to form a double helix. The strands are held together by complementary base pairs: A always pairs with T, and C always pairs with G. This base sequence stores genetic code. RNA is also a nucleic acid but is usually single-stranded. It contains the sugar ribose and uses uracil (U) instead of thymine, and it is much shorter than DNA. Messenger RNA (mRNA) carries a copy of the gene code from the DNA in the nucleus to the ribosome in the cytoplasm.',
      examples: [
        'A DNA strand has the sequence A C G T. Step 1 use complementary base pairing. Step 2 A pairs with T, C with G, G with C and T with A. Step 3 the complementary strand sequence is T G C A.',
        'A DNA sample contains 30% adenine. Step 1 because A pairs with T, thymine is also 30%. Step 2 A plus T = 60%, leaving 40% for C and G together. Step 3 C equals G, so each is 20%.',
        'Compare DNA and RNA. Step 1 DNA is double-stranded and has deoxyribose and thymine. Step 2 RNA is usually single-stranded and has ribose and uracil. Step 3 mRNA is short and carries the genetic code from DNA to the ribosome.'
      ],
      terms: [
        ['nucleotide', 'The repeating unit of DNA, made of a deoxyribose sugar, a phosphate group and a base.', 'nucleotides'],
        ['double helix', 'The twisted two-stranded shape of a DNA molecule.', 'double-helix'],
        ['complementary base pairing', 'The rule that adenine pairs with thymine and cytosine pairs with guanine in DNA.', 'base pairing;complementary bases'],
        ['mRNA', 'Messenger RNA, a single-stranded molecule that carries the genetic code from DNA to the ribosome.', 'messenger RNA']
      ],
      facts: [
        ['What are the three parts of a DNA nucleotide?', 'deoxyribose sugar, phosphate and a base;sugar, phosphate and base;deoxyribose, phosphate, base', 'Each nucleotide contains a deoxyribose sugar, a phosphate group and one base.', 'One sugar, one phosphate, one base.'],
        ['Which base pairs with adenine in DNA?', 'thymine;T', 'Adenine always pairs with thymine by complementary base pairing.', 'In DNA it is not uracil.'],
        ['Which base is found in RNA but not in DNA?', 'uracil;U', 'RNA contains uracil instead of thymine.', 'RNA uses U.'],
        ['What is the main role of mRNA?', 'carry the genetic code from DNA to the ribosome;carries the code from DNA to the ribosome;carry the code to the ribosome', 'mRNA carries the genetic code from DNA in the nucleus to a ribosome in the cytoplasm.', 'Think of mRNA as a messenger.']
      ],
      calcs: [
        ['A DNA sample contains 30% adenine. What percentage of its bases is cytosine?', 20, '%', 0.1, '20', 'Adenine = 30%, so thymine = 30% by base pairing. That leaves 100 - 60 = 40% for C + G. Since C = G, cytosine = 20%.', 'Use A = T first, then split the remaining percentage equally between C and G.'],
        ['A DNA coding strand has 1,200 bases. Guanine makes up 25% of the bases. How many cytosine bases are in the strand?', 300, 'bases', 0.1, '300', 'By complementary base pairing, cytosine also makes up 25%. Number = 0.25 x 1200 = 300 bases.', 'G pairs with C, so the percentages of G and C are equal.']
      ],
      choice: ['Which row correctly compares DNA and RNA?', ['DNA is double-stranded with thymine; RNA is usually single-stranded with uracil.', 'DNA is single-stranded with uracil; RNA is double-stranded with thymine.', 'DNA contains ribose; RNA contains deoxyribose.', 'DNA contains uracil; RNA contains thymine.'], 0, 'DNA is double-stranded, contains deoxyribose and thymine. RNA is usually single-stranded, contains ribose and uracil.', 'Check strand number, sugar and the base that replaces thymine.'],
      written: ['Describe the structure of DNA and explain how it differs from RNA. (5 marks)', [
        ['DNA is a polymer of nucleotides', ['polymer of nucleotides', 'nucleotides']],
        ['each nucleotide has deoxyribose sugar, phosphate and a base', ['deoxyribose', 'phosphate', 'base']],
        ['DNA has bases A, T, C and G', ['adenine', 'thymine', 'cytosine', 'guanine']],
        ['DNA is double-stranded and forms a double helix', ['double-stranded', 'double helix']],
        ['complementary base pairing: A with T and C with G', ['complementary base pairing', 'A pairs with T', 'C pairs with G', 'base pairing']],
        ['RNA is usually single-stranded', ['single-stranded', 'RNA is usually single-stranded']],
        ['RNA has ribose and uracil instead of thymine', ['ribose', 'uracil']],
        ['mRNA carries the genetic code from DNA to the ribosome', ['mRNA', 'carries the genetic code', 'ribosome']]
      ], 5, 'DNA is a polymer of nucleotides. Each nucleotide contains a deoxyribose sugar, a phosphate group and one base. DNA contains the bases adenine, thymine, cytosine and guanine. It is double-stranded and twisted into a double helix, held together by complementary base pairing: adenine pairs with thymine and cytosine pairs with guanine. RNA is usually single-stranded, contains ribose instead of deoxyribose and has uracil instead of thymine. mRNA carries the genetic code from DNA to the ribosome.', 'Include the nucleotide parts, the helix, base pairing, and at least two differences from RNA.', 'Structure of DNA first, then compare RNA using strand number, sugar and bases.'],
      recap: 'DNA is a double helix of nucleotides with complementary base pairing (A-T, C-G); RNA is usually single-stranded, contains ribose and uracil, and mRNA carries the code to the ribosome.'
    },
    {
      id: 'protein-synthesis', sec: 'inheritance', sp: ['3.18B'], diff: 'stretch', rich: true,
      title: 'Protein synthesis: from gene to protein',
      summary: 'Explain transcription and translation step by step, and link the amino acid sequence to protein shape and function.',
      teach: 'A gene controls a characteristic by coding for a protein. The order of bases in the gene is the order of amino acids in that protein. Protein synthesis happens in two main stages. First, transcription: in the nucleus, the DNA double helix unwinds and a complementary mRNA molecule is made using one DNA strand as a template. The mRNA carries the base sequence out of the nucleus through a nuclear pore to a ribosome in the cytoplasm. Second, translation: the ribosome reads the mRNA bases in groups of three, called codons. Each codon codes for one amino acid. The ribosome joins the amino acids in the correct sequence to form a polypeptide chain. The chain folds into a specific three-dimensional shape, and this shape determines the protein s function. For example, an enzyme needs a specific active site shape to bind its substrate. If a mutation changes the DNA base sequence, the amino acid sequence may change, so the protein may fold differently and stop working. Exam answers must keep the locations clear: transcription in the nucleus, translation at the ribosome in the cytoplasm.',
      examples: [
        'Describe transcription. Step 1 the DNA double helix unwinds in the nucleus. Step 2 one DNA strand acts as a template and complementary RNA bases pair with it to form mRNA. Step 3 mRNA carries the copied base sequence out of the nucleus to the ribosome.',
        'Describe translation. Step 1 mRNA attaches to a ribosome in the cytoplasm. Step 2 the ribosome reads the mRNA in codons of three bases. Step 3 each codon codes for an amino acid, and the ribosome links the amino acids in order to form a polypeptide chain.',
        'A mutation changes one DNA base, so one amino acid in an enzyme is replaced. Step 1 the mRNA codon changes. Step 2 a different amino acid is inserted into the polypeptide. Step 3 the protein folds into a different shape, the active site no longer fits the substrate, and the enzyme cannot catalyse the reaction.',
        'A protein has 240 amino acids. The coding region of the mRNA must contain at least 240 codons. Step 1 each codon has 3 bases. Step 2 240 x 3 = 720 bases. Step 3 the mRNA sequence therefore needs at least 720 bases to code for this polypeptide.'
      ],
      terms: [
        ['transcription', 'The copying of a DNA gene into a complementary mRNA molecule in the nucleus.', 'transcribe'],
        ['translation', 'The building of a polypeptide chain from amino acids at a ribosome, using the mRNA base sequence.', 'translate'],
        ['mRNA', 'Messenger RNA, which carries the genetic code from DNA in the nucleus to the ribosome.', 'messenger RNA'],
        ['ribosome', 'The organelle in the cytoplasm where amino acids are joined together to make a protein.', 'ribosomes']
      ],
      facts: [
        ['Where does transcription happen?', 'in the nucleus;nucleus', 'Transcription takes place in the nucleus, where the DNA is located.', 'It happens where DNA is stored.'],
        ['What molecule carries the genetic code from the nucleus to the ribosome?', 'mRNA;messenger RNA', 'mRNA carries the code for the amino acid sequence from DNA to the ribosome.', 'It is the messenger.'],
        ['What is a group of three mRNA bases that codes for one amino acid called?', 'codon;codons;triplet', 'A codon is a group of three mRNA bases that codes for one amino acid.', 'Three bases code for one amino acid.'],
        ['What does the ribosome do during translation?', 'joins amino acids in order to make a polypeptide;joins amino acids together;makes a polypeptide;forms a polypeptide chain', 'The ribosome reads codons on mRNA and joins the amino acids in the coded order to form a polypeptide.', 'It builds the chain of amino acids.']
      ],
      calcs: [
        ['A protein contains 240 amino acids. What is the minimum number of mRNA bases needed to code for it?', 720, 'bases', 0.1, '720', 'Each amino acid is coded by a codon of 3 mRNA bases. Total = 240 x 3 = 720 bases.', 'Multiply the number of amino acids by the number of bases per codon.'],
        ['The coding region of an mRNA molecule contains 900 bases. What is the maximum number of amino acids it can code for?', 300, 'amino acids', 0.1, '300', 'Number of codons = 900 / 3 = 300. Each codon codes for one amino acid, so at most 300 amino acids.', 'Divide the number of bases by 3 to count codons.']
      ],
      choice: ['Which sequence correctly describes protein synthesis?', ['DNA unwinds in the nucleus; mRNA is made; mRNA moves to a ribosome; amino acids are joined in order.', 'mRNA is copied from protein in the cytoplasm; DNA carries it to the nucleus; amino acids are made at the ribosome.', 'DNA leaves the nucleus; a ribosome copies DNA into protein; mRNA joins the amino acids in the cytoplasm.', 'A ribosome unwinds DNA in the cytoplasm; translation happens in the nucleus; mRNA joins amino acids.'], 0, 'Transcription makes mRNA in the nucleus using DNA as a template. Translation at the ribosome joins amino acids in the order coded by mRNA. DNA stays in the nucleus.', 'Check both locations: transcription in the nucleus, translation at the ribosome.'],
      written: ['Explain how a gene controls the production of a protein. (5 marks)', [
        ['a gene is a section of DNA that codes for a protein', ['gene', 'section of DNA', 'codes for a protein']],
        ['transcription happens in the nucleus', ['transcription', 'nucleus']],
        ['DNA unwinds and mRNA is made using complementary bases', ['DNA unwinds', 'mRNA is made', 'complementary']],
        ['mRNA carries the code from the nucleus to a ribosome in the cytoplasm', ['mRNA carries', 'nucleus to a ribosome', 'ribosome in the cytoplasm']],
        ['the ribosome reads mRNA in codons of three bases', ['codons', 'three bases', 'translation']],
        ['each codon codes for an amino acid', ['each codon', 'codes for an amino acid', 'amino acid']],
        ['amino acids are joined in order to form a polypeptide chain', ['amino acids are joined', 'polypeptide', 'chain']],
        ['the chain folds into a specific shape that determines the protein function', ['folds', 'specific shape', 'function']]
      ], 5, 'A gene is a section of DNA that codes for a protein. In transcription in the nucleus, the DNA unwinds and a complementary mRNA molecule is made. mRNA carries the code from the nucleus to a ribosome in the cytoplasm. In translation, the ribosome reads the mRNA in codons of three bases, and each codon codes for an amino acid. The ribosome joins the amino acids in order to form a polypeptide chain. The chain folds into a specific shape, which determines the function of the protein.', 'Include both stages, their locations, codons and the link to protein shape and function.', 'Use the words transcription, mRNA, ribosome, codon, amino acid and folding.'],
      recap: 'Transcription copies DNA into mRNA in the nucleus; translation at the ribosome joins amino acids in codon order to make a polypeptide that folds into a functional protein.'
    },
    {
      id: 'monohybrid-inheritance', sec: 'inheritance', sp: ['3.19', '3.20'], diff: 'core',
      title: 'Monohybrid inheritance and Punnett squares',
      summary: 'Use Punnett squares to predict the genotypes and phenotypes of offspring for a single gene cross.',
      teach: 'Monohybrid inheritance follows one gene with two alleles, for example T for tall and t for short. Each parent is diploid, so its body cells have two alleles, but its gametes carry only one allele because meiosis halves the chromosome number. A Punnett square shows all the possible ways the gametes can combine at fertilisation. Name the parental genotypes, write the gametes, fill the square, then list the offspring genotypes and phenotypes. For a cross between two heterozygous parents, Tt x Tt, the expected genotype ratio is 1 TT : 2 Tt : 1 tt, which gives a 3 : 1 phenotype ratio of tall to short. For Tt x tt, the expected ratio is 1 Tt : 1 tt, so 1 : 1 tall to short. Exam questions often ask for a percentage or probability, so state the ratio or fraction clearly.',
      examples: [
        'Cross two heterozygous tall pea plants: Tt x Tt. Step 1 gametes from each parent are T and t. Step 2 Punnett square gives TT, Tt, Tt, tt. Step 3 genotypes are 1 TT : 2 Tt : 1 tt. Step 4 phenotypes are 3 tall : 1 short, so 75% tall and 25% short.',
        'Cross a heterozygous tall plant with a short plant: Tt x tt. Step 1 gametes are T and t from the first plant, and only t from the second. Step 2 square gives Tt, Tt, tt, tt. Step 3 phenotypes are 2 tall : 2 short, so the expected ratio is 1 : 1 and the probability of tall offspring is 50%.',
        'A test question gives 200 offspring expected from Bb x Bb. Step 1 the recessive phenotype bb is 1/4 of the offspring. Step 2 number = 1/4 x 200 = 50. Step 3 expected dominant phenotype B_ = 3/4 x 200 = 150. Check the total is 200.'
      ],
      terms: [
        ['homozygous', 'Having two identical alleles for a gene, for example TT or tt.', 'homozygote'],
        ['heterozygous', 'Having two different alleles for a gene, for example Tt.', 'heterozygote'],
        ['gamete', 'A sex cell such as a sperm, egg or pollen grain that carries one allele from each gene pair.', 'gametes'],
        ['Punnett square', 'A grid that shows the possible allele combinations in offspring from the gametes of two parents.', 'punnett grid;genetic diagram']
      ],
      facts: [
        ['What alleles can a heterozygous Tt plant put into its gametes?', 'T or t;T and t;one T or one t', 'A gamete receives one allele from each pair, so Tt produces T and t gametes in equal numbers.', 'Each gamete gets only one of the two alleles.'],
        ['What is the expected phenotype ratio from Tt x Tt?', '3 tall : 1 short;3:1;3 to 1', 'TT and Tt are tall while only tt is short, giving 3 tall : 1 short.', 'Three of the four boxes show the dominant phenotype.'],
        ['What is the expected genotype ratio from Tt x Tt?', '1 TT : 2 Tt : 1 tt;1:2:1;1 to 2 to 1', 'The Punnett square gives one TT, two Tt and one tt.', 'Count the four boxes in the square.'],
        ['A cross between Tt and tt gives what phenotype ratio?', '1 tall : 1 short;1:1;1 to 1', 'Half the offspring are Tt (tall) and half are tt (short).', 'Set up the Tt x tt square.']
      ],
      calcs: [
        ['In a cross between two heterozygous parents Bb x Bb, what percentage of offspring are expected to have the recessive phenotype bb?', 25, '%', 0.1, '25', 'The Punnett square gives 1 bb out of 4 combinations. Percentage = 1/4 x 100 = 25%.', 'Work out the fraction of boxes that are bb, then multiply by 100.'],
        ['A cross between a heterozygous tall plant Tt and a short plant tt produces 200 offspring. How many are expected to be tall?', 100, 'offspring', 0.1, '100', 'Tt x tt gives 1 Tt : 1 tt, so half the offspring are tall. Number = 1/2 x 200 = 100.', 'Half of the gametes from the heterozygous parent carry T.']
      ],
      choice: ['A heterozygous black guinea pig Bb is crossed with a white guinea pig bb. Which offspring ratio is expected?', ['1 black : 1 white', '3 black : 1 white', '1 black : 3 white', 'All black'], 0, 'Bb x bb gives two Bb black offspring and two bb white offspring, so the ratio is 1 black : 1 white.', 'Use a Punnett square with gametes B and b crossed with b and b.'],
      written: ['Two heterozygous tall pea plants Tt are crossed. Draw a Punnett square and state the expected genotype and phenotype ratios of the offspring. (5 marks)', [
        ['parental genotypes are Tt and Tt', ['Tt', 'Tt x Tt', 'heterozygous']],
        ['gametes are T and t from each parent', ['gametes', 'T and t']],
        ['Punnett square gives TT, Tt, Tt and tt', ['TT', 'Tt', 'tt']],
        ['genotype ratio is 1 TT : 2 Tt : 1 tt', ['1 TT : 2 Tt : 1 tt', '1:2:1', '1 to 2 to 1']],
        ['phenotype ratio is 3 tall : 1 short', ['3 tall : 1 short', '3:1', 'three tall to one short']],
        ['75% tall and 25% short', ['75%', '25%']]
      ], 4, 'The parental genotypes are Tt and Tt. Each parent produces T and t gametes in equal numbers. The Punnett square gives TT, Tt, Tt and tt. The genotype ratio is 1 TT : 2 Tt : 1 tt. Because T is dominant, TT and Tt are tall and only tt is short, so the phenotype ratio is 3 tall : 1 short, which is 75% tall and 25% short.', 'Write the parents, gametes, square, then both ratios.', 'Four boxes: one TT, two Tt, one tt.'],
      recap: 'Monohybrid crosses use one gene and a Punnett square; Tt x Tt gives 1 TT : 2 Tt : 1 tt and a 3 : 1 phenotype ratio.'
    },
    {
      id: 'codominance', sec: 'inheritance', sp: ['3.21B'], diff: 'stretch',
      title: 'Codominance and multiple alleles',
      summary: 'Explain codominance, use the ABO blood group system with three alleles, and complete codominance crosses.',
      teach: 'With simple dominance, the recessive allele is hidden in a heterozygote. In codominance, both alleles are expressed in the phenotype of a heterozygote, so neither allele is recessive to the other. Human ABO blood groups are controlled by a gene with three alleles: IA, IB and i. This is an example of multiple alleles because there are more than two alleles of the gene in the population, although any one person has only two. IA and IB are codominant, so IAIB gives blood group AB. Allele i is recessive, so blood group O is ii. Blood group A can be IAIA or IAi, and blood group B can be IBIB or IBi. In Punnett squares, write the two alleles in each gamete and combine them carefully. A classic animal example is roan coat colour in shorthorn cattle: red RR and white WW are codominant, and the heterozygote RW has both red and white hairs. Always state the phenotype that results from both alleles being expressed.',
      examples: [
        'A parent with blood group A (IAi) and a parent with blood group B (IBi) have children. Step 1 gametes are IA or i, and IB or i. Step 2 square gives IAIB, IAi, IBi and ii. Step 3 phenotypes are AB, A, B and O, each with probability 25%.',
        'Cross two roan shorthorn cattle RW x RW, where red R and white W are codominant. Step 1 gametes are R and W from each parent. Step 2 square gives RR, RW, RW and WW. Step 3 phenotypes are 1 red : 2 roan : 1 white, because the roan RW coat contains both red and white hairs.',
        'A person with blood group AB has genotype IAIB. Step 1 IA and IB are codominant, so both are expressed. Step 2 the gametes are IA and IB in equal numbers. Step 3 this person cannot have a blood group O child with a group O partner, because they cannot pass on an i allele.'
      ],
      terms: [
        ['codominance', 'When both alleles are expressed in the phenotype of a heterozygote so both effects are seen.', 'codominant'],
        ['multiple alleles', 'When a gene has more than two different alleles in a population, such as the ABO blood group gene.', 'multiple allele'],
        ['allele', 'A different version of a gene.', 'alleles'],
        ['genotype', 'The combination of alleles an organism has for a characteristic.', '']
      ],
      facts: [
        ['What does codominance mean for a heterozygote?', 'both alleles are expressed;both alleles are expressed in the phenotype;both phenotypes are seen', 'In codominance both alleles are expressed in the heterozygote, so both effects appear in the phenotype.', 'Neither allele hides the other.'],
        ['Which two ABO alleles are codominant?', 'IA and IB;IA IB;A and B alleles', 'IA and IB are codominant, so a person with IAIB has blood group AB.', 'These two alleles give blood group AB together.'],
        ['What is the genotype of blood group O?', 'ii;two i alleles', 'Blood group O is homozygous recessive ii because i is recessive to both IA and IB.', 'O needs two recessive alleles.'],
        ['How many alleles are there for ABO blood groups in the population?', '3;three;IA, IB and i', 'The ABO gene has three alleles in the population: IA, IB and i.', 'Count IA, IB and i.']
      ],
      calcs: [
        ['Two roan shorthorn cattle RW are crossed, where R is red and W is white. What percentage of offspring are expected to be red RR?', 25, '%', 0.1, '25', 'RW x RW gives RR, RW, RW and WW. One of the four is RR, so 1/4 x 100 = 25%.', 'Draw the Punnett square and count RR.'],
        ['A woman with genotype IAi and a man with genotype IBi have a child. What is the probability that the child has blood group O?', 25, '%', 0.1, '25', 'The cross IAi x IBi gives IAIB, IAi, IBi and ii. Blood group O is ii, one of four outcomes, so the probability is 25%.', 'Blood group O requires ii, so both parents must pass on i.']
      ],
      choice: ['A parent with blood group AB (IAIB) and a parent with blood group O (ii) have children. Which blood groups are possible?', ['A or B', 'AB or O', 'Only AB', 'A, B, AB or O'], 0, 'IAIB x ii gives IAi (blood group A) and IBi (blood group B), so only A or B are possible.', 'Write the gametes: IA or IB crossed with i only.'],
      written: ['Explain codominance using the human ABO blood groups, including the meaning of multiple alleles. (5 marks)', [
        ['both alleles are expressed in the heterozygote', ['both alleles are expressed', 'codominance']],
        ['IA and IB are codominant', ['IA', 'IB', 'codominant']],
        ['IAIB gives blood group AB', ['IAIB', 'AB']],
        ['i is recessive so ii gives blood group O', ['ii', 'blood group O', 'recessive']],
        ['there are three alleles in the population: IA, IB and i', ['three alleles', 'IA, IB and i', 'multiple alleles']],
        ['each person still has only two alleles', ['two alleles', 'only two']],
        ['blood group A is IAIA or IAi and blood group B is IBIB or IBi', ['IAIA', 'IAi', 'IBIB', 'IBi']]
      ], 4, 'In codominance both alleles are expressed in the phenotype of a heterozygote, so neither allele hides the other. In the ABO blood group system, the gene has multiple alleles because there are three alleles in the population: IA, IB and i. IA and IB are codominant, so the genotype IAIB gives blood group AB. Allele i is recessive, so ii gives blood group O. Blood group A can be IAIA or IAi, and blood group B can be IBIB or IBi. Each person still has only two of the three alleles.', 'Explain codominance, name the three alleles and link each genotype to its blood group.', 'IA and IB are both expressed; i is recessive; ii is O.'],
      recap: 'In codominance both alleles show in the heterozygote; ABO blood groups have three alleles (IA, IB, i), with IAIB giving AB and ii giving O.'
    },
    {
      id: 'polygenic-inheritance', sec: 'inheritance', sp: ['3.22'], diff: 'core',
      title: 'Polygenic inheritance and continuous variation',
      summary: 'Explain how several genes together produce continuous variation such as height, and why environment also matters.',
      teach: 'Some characteristics are controlled by several genes working together; these are called polygenic characteristics. Each gene adds a small effect, so the phenotypes form a continuous range rather than two or three separate types. Human height and skin colour are examples. This produces continuous variation, where individuals vary gradually between two extremes and can be plotted as a smooth bell-shaped distribution. Continuous characteristics are also affected by the environment, for example diet and childhood health affect height. In contrast, discontinuous variation gives distinct categories with no in-between values, such as ABO blood group or the presence or absence of dimples; this is usually controlled by one or a few genes with large effects. In exam answers, always link polygenic inheritance to many genes, small additive effects, a range of phenotypes, and environmental influence.',
      examples: [
        'Height in humans is polygenic. Step 1 many genes each add a small amount to height. Step 2 this creates a continuous range from short to tall, not two discrete groups. Step 3 the environment, especially diet and health during growth, also affects the final height.',
        'A class records heights to the nearest centimetre. Step 1 most students fall near the middle of the range and fewer are at the extremes. Step 2 this gives a smooth, roughly bell-shaped distribution. Step 3 this pattern is typical of continuous variation controlled by many genes plus environment.',
        'Compare height with blood group. Step 1 height shows continuous variation with a range of values. Step 2 blood group shows discontinuous variation because people fall into distinct groups A, B, AB or O. Step 3 height is polygenic and influenced by environment, while blood group is controlled by alleles at one gene.'
      ],
      terms: [
        ['polygenic', 'A characteristic controlled by several genes working together.', 'polygenic inheritance;polygenes'],
        ['continuous variation', 'Variation where individuals show a range of values between two extremes, such as height.', 'continuous characteristic'],
        ['discontinuous variation', 'Variation where individuals fall into distinct categories with no intermediate values, such as blood group.', 'discontinuous characteristic'],
        ['environmental variation', 'Differences between organisms caused by their surroundings, diet or lifestyle rather than their genes.', 'environmental factor']
      ],
      facts: [
        ['How many genes control a polygenic characteristic?', 'several;many;more than one', 'Polygenic characteristics are controlled by several genes working together.', 'Poly means many.'],
        ['What type of variation do polygenic characteristics usually show?', 'continuous variation;continuous', 'Many genes with small additive effects produce a continuous range of phenotypes.', 'Think of a smooth range of heights.'],
        ['Give one environmental factor that affects human height.', 'diet;nutrition;health;exercise;disease', 'Diet and general health during growth affect how tall a person becomes.', 'Think about food and health during childhood.'],
        ['Is blood group continuous or discontinuous variation?', 'discontinuous;discontinuous variation', 'Blood groups are distinct categories A, B, AB and O, so this is discontinuous variation.', 'There are no values between blood group A and B.']
      ],
      calcs: [
        ['A survey of 250 students finds that 40% have a height between 160 cm and 170 cm. How many students is this?', 100, 'students', 0.1, '100', 'Number = 40% of 250 = 0.40 x 250 = 100 students.', 'Change 40% to 0.40 and multiply by the total.'],
        ['The shortest student in a class is 150 cm and the tallest is 180 cm. What is the midpoint of this height range?', 165, 'cm', 0.1, '165', 'Midpoint = (150 + 180) / 2 = 330 / 2 = 165 cm.', 'Add the two extremes and divide by 2.']
      ],
      choice: ['Which characteristic is the best example of continuous variation?', ['Human height', 'ABO blood group', 'Presence or absence of a widow s peak', 'Whether a pea plant is tall or short'], 0, 'Human height shows a continuous range of values because it is polygenic and affected by the environment. The other examples give distinct categories.', 'Continuous variation has a smooth range with values in between.'],
      written: ['Explain why human height shows continuous variation. (4 marks)', [
        ['height is controlled by many genes', ['many genes', 'polygenic', 'several genes']],
        ['each gene adds a small effect', ['small effect', 'adds', 'additive']],
        ['this produces a range of phenotypes between two extremes', ['range of phenotypes', 'continuous', 'between two extremes']],
        ['the environment also affects height, for example diet', ['environment', 'diet', 'nutrition']],
        ['the distribution is roughly bell-shaped or normal', ['bell-shaped', 'normal distribution', 'smooth distribution']]
      ], 4, 'Human height is polygenic, controlled by many genes that each add a small effect. Together these genes produce a continuous range of phenotypes between two extremes rather than distinct categories. The environment also affects height, especially diet and health during growth. This gives a roughly bell-shaped distribution of heights in a population.', 'Link many genes, small additive effects, a range of phenotypes and environmental influence.', 'Polygenic = many genes; continuous = range; environment also matters.'],
      recap: 'Polygenic inheritance involves several genes with small additive effects, producing continuous variation that is also influenced by the environment.'
    },
    {
      id: 'monohybrid-practice', sec: 'inheritance', sp: ['3.23', '3.25'], diff: 'stretch',
      title: 'Monohybrid problem solving and test crosses',
      summary: 'Practise multi-step monohybrid crosses, F1 and F2 ratios, and how a test cross finds an unknown genotype.',
      teach: 'Exam questions often hide the parents inside a story. Work through a reliable method: choose clear allele symbols, write the phenotype and genotype of each parent, decide the gametes, complete a Punnett square, then answer exactly what is asked. When two true-breeding parents differ in one characteristic, the F1 offspring are all heterozygous and show the dominant phenotype. If the F1 plants are crossed with each other, the F2 generation shows a 3 : 1 dominant : recessive phenotype ratio and a 1 : 2 : 1 genotype ratio. A test cross is used to find the genotype of an individual showing the dominant phenotype. Cross it with a homozygous recessive individual. If any offspring show the recessive phenotype, the unknown parent must be heterozygous; if all offspring show the dominant phenotype, the parent is likely homozygous dominant, though many offspring are needed for confidence. Always check that ratios add up to the total number of offspring.',
      examples: [
        'A true-breeding tall pea plant TT is crossed with a true-breeding short plant tt. Step 1 all gametes are T from the first and t from the second. Step 2 all F1 offspring are Tt. Step 3 all F1 show the dominant tall phenotype. Step 4 crossing Tt x Tt gives an F2 ratio of 3 tall : 1 short.',
        'A black rabbit B_ is test-crossed with a white rabbit bb. Step 1 if the black rabbit is BB, all offspring are Bb and black. Step 2 if it is Bb, the cross gives Bb and bb in a 1 : 1 ratio. Step 3 if even one white bb offspring appears, the black parent must be heterozygous Bb. If 20 offspring are all black, BB is likely.',
        'A cross produces 640 F2 offspring from two heterozygous parents. Step 1 the recessive phenotype is 1/4 of F2. Step 2 1/4 x 640 = 160 recessive offspring. Step 3 dominant offspring = 3/4 x 640 = 480. Check 160 + 480 = 640.'
      ],
      terms: [
        ['test cross', 'A cross between an unknown dominant-phenotype individual and a homozygous recessive individual to find the unknown genotype.', 'test crossing'],
        ['F1 generation', 'The first filial generation, the offspring of the parental cross.', 'F1;first filial'],
        ['F2 generation', 'The second filial generation, produced by crossing members of the F1 generation.', 'F2;second filial'],
        ['phenotype ratio', 'The ratio of different phenotypes expected among offspring, such as 3 : 1.', 'phenotypic ratio']
      ],
      facts: [
        ['How do you write the gametes of a homozygous dominant plant TT?', 'all T;T only;T', 'A homozygous dominant TT plant produces only T gametes.', 'Both alleles are the same.'],
        ['What phenotype ratio appears in the F2 generation of a monohybrid cross between heterozygous parents?', '3 : 1;3:1;3 to 1', 'Tt x Tt gives 3 dominant : 1 recessive in the F2 phenotype.', 'One quarter are recessive.'],
        ['What do you cross an unknown dominant-phenotype individual with in a test cross?', 'a homozygous recessive individual;homozygous recessive;recessive', 'A test cross uses a homozygous recessive partner so recessive alleles can be revealed in the offspring.', 'Use bb or tt to reveal hidden alleles.'],
        ['If a test cross of a black rabbit B_ with a white bb rabbit produces some white bb offspring, what is the black rabbit genotype?', 'Bb;heterozygous', 'White offspring must be bb, so each parent gave one b. The black parent is therefore Bb.', 'It must carry the recessive allele to pass it on.']
      ],
      calcs: [
        ['In an F2 generation of 640 offspring from Tt x Tt, how many are expected to be short tt?', 160, 'offspring', 0.1, '160', 'Short tt is 1/4 of the offspring. Number = 1/4 x 640 = 160 offspring.', 'One quarter of the F2 are recessive.'],
        ['A test cross Tt x tt produces 380 offspring. How many are expected to be tall?', 190, 'offspring', 0.1, '190', 'Tt x tt gives 1 tall Tt : 1 short tt, so half are tall. Number = 1/2 x 380 = 190 offspring.', 'Half the offspring receive the T allele.']
      ],
      choice: ['A tall pea plant of unknown genotype is crossed with a short tt plant. All 40 offspring are tall. What is the most likely explanation?', ['The tall parent is homozygous dominant TT.', 'The tall parent is heterozygous Tt.', 'The short parent is heterozygous.', 'The tall parent is homozygous recessive tt.'], 0, 'All tall offspring with no short offspring over 40 trials strongly suggest the tall parent is TT, producing only T gametes. A Tt parent would be expected to give about half short offspring.', 'A homozygous recessive tt parent can only give t, so all offspring received T from the tall parent.'],
      written: ['A tall pea plant T_ is crossed with a short pea plant tt. Explain how a test cross could determine whether the tall plant is TT or Tt. (5 marks)', [
        ['the short plant is homozygous recessive tt and gives only t gametes', ['tt', 'only t', 'homozygous recessive']],
        ['if the tall plant is TT all gametes are T so all offspring are Tt and tall', ['TT', 'all offspring', 'all tall', 'Tt and tall']],
        ['if the tall plant is Tt it produces T and t gametes', ['Tt', 'T and t']],
        ['then the offspring would be about half tall Tt and half short tt', ['half tall', 'half short', '1 tall : 1 short', '1 : 1']],
        ['any short tt offspring proves the tall parent is heterozygous Tt', ['short offspring', 'tt offspring', 'heterozygous']],
        ['many offspring increase confidence in the conclusion', ['many offspring', 'large number', 'more reliable']]
      ], 5, 'The short parent is homozygous recessive tt and can only give t gametes. If the unknown tall plant is TT, all its gametes are T, so all offspring are Tt and tall. If the plant is Tt, it produces T and t gametes, so the offspring are expected to be about half tall Tt and half short tt in a 1 : 1 ratio. The appearance of any short tt offspring proves the tall parent is heterozygous Tt. A large number of offspring makes the conclusion more reliable.', 'Describe both possible outcomes and what each one proves.', 'TT gives all tall; Tt gives a 1 : 1 ratio.'],
      recap: 'Work monohybrid crosses methodically; F2 from heterozygotes is 3 : 1, and a test cross with a homozygous recessive partner reveals whether a dominant phenotype is TT or Tt.'
    },
    {
      id: 'pedigrees', sec: 'inheritance', sp: ['3.24'], diff: 'core',
      title: 'Pedigree charts and family inheritance',
      summary: 'Read pedigree charts, identify carriers and deduce whether an inherited condition is dominant or recessive.',
      teach: 'A pedigree chart uses circles for females and squares for males. Shaded symbols show individuals with a particular phenotype or condition, while unshaded symbols show unaffected individuals. Pedigrees help trace how alleles pass through families across generations. A key clue is that unaffected parents can have an affected child only if the condition is recessive: both parents must be heterozygous carriers and the child is homozygous recessive. If the condition were dominant, every affected child would need at least one affected parent. A carrier is a heterozygous individual who has one recessive allele but does not show the recessive phenotype. In a cross between two carriers Cc x Cc, each child has a 1 in 4 chance of being affected cc, a 1 in 2 chance of being a carrier Cc and a 1 in 4 chance of being homozygous dominant CC. Each pregnancy is independent, so previous children do not change the probability for the next child.',
      examples: [
        'Two unaffected parents have an affected child. Step 1 if the condition were dominant, an affected child would need an affected parent. Step 2 both parents are unaffected, so the condition must be recessive. Step 3 both parents are carriers Cc and the affected child is cc.',
        'A recessive condition runs in a family. Step 1 an unaffected parent is Cc and the other is cc. Step 2 a Punnett square gives Cc, Cc, cc, cc. Step 3 there is a 50% chance that a child is a carrier Cc and a 50% chance that a child is affected cc.',
        'A pedigree shows an affected child with affected parents, and the condition appears in every generation. Step 1 this continuous pattern suggests a dominant allele. Step 2 an affected parent can pass on the dominant allele to roughly half of the children. Step 3 the affected child could be heterozygous and the other parent could be unaffected homozygous recessive.'
      ],
      terms: [
        ['pedigree', 'A family tree diagram that shows the inheritance of a characteristic across several generations.', 'pedigree chart;family tree'],
        ['carrier', 'A heterozygous individual who has one recessive allele for a condition but does not show the recessive phenotype.', 'carriers'],
        ['dominant allele', 'An allele that is expressed in the phenotype even when only one copy is present.', ''],
        ['recessive allele', 'An allele that is only expressed in the phenotype when two copies are present.', '']
      ],
      facts: [
        ['In a pedigree chart, what does a square represent?', 'a male;male', 'Squares represent males and circles represent females.', 'Circles and squares: which is male?'],
        ['Two unaffected parents have a child with a condition. What does this show about the allele causing the condition?', 'it is recessive;recessive', 'Unaffected parents can have an affected child only if the condition is recessive and both parents are carriers.', 'Neither parent shows the condition, so the allele must be hidden.'],
        ['What genotype does a carrier of a recessive condition have?', 'heterozygous;one dominant and one recessive allele', 'A carrier is heterozygous and has one recessive allele hidden by the dominant allele.', 'One copy of each allele.'],
        ['Two carrier parents Cc have a child. What is the probability the child is a carrier Cc?', '1 in 2;50%;1/2', 'Cc x Cc gives 1 CC : 2 Cc : 1 cc, so half the children are carriers.', 'Two of the four boxes are Cc.']
      ],
      calcs: [
        ['Two carriers Cc have children. What is the probability that a child is affected cc?', 25, '%', 0.1, '25', 'Cc x Cc gives 1 CC : 2 Cc : 1 cc. Only one of the four outcomes is cc, so 1/4 x 100 = 25%.', 'Draw the cross and count cc boxes.'],
        ['Two carrier parents are expecting. They already have two unaffected children. What is the probability that their next child is affected?', 25, '%', 0.1, '25', 'Each pregnancy is an independent event. The probability remains 1/4 = 25%, regardless of previous children.', 'Previous children do not change the alleles in the next gametes.']
      ],
      choice: ['In a pedigree, two unaffected parents have three unaffected daughters and one affected son. Which conclusion is best?', ['The condition is recessive and both parents are carriers.', 'The condition is dominant and the father is affected.', 'The condition is sex-linked and the mother is affected.', 'The condition is caused only by the environment.'], 0, 'Unaffected parents producing an affected child means the condition must be recessive, with both parents heterozygous carriers. The sex of the children does not prove it is sex-linked.', 'Unaffected parents with an affected child is the key clue for a recessive allele.'],
      written: ['Unaffected parents have a child with a recessive condition. Explain how this is possible and use a genetic diagram to give the expected ratios for their future children. (5 marks)', [
        ['the condition is recessive so affected child is homozygous recessive', ['recessive', 'homozygous recessive']],
        ['both unaffected parents must be heterozygous carriers', ['heterozygous', 'carriers', 'carrier']],
        ['use symbols such as C for dominant and c for recessive', ['Cc', 'Cc x Cc', 'C and c']],
        ['the Punnett square gives 1 CC : 2 Cc : 1 cc', ['1 CC : 2 Cc : 1 cc', '1:2:1', 'CC', 'Cc', 'cc']],
        ['each child has a 25% chance of being affected', ['25%', '1 in 4']],
        ['each child has a 50% chance of being a carrier', ['50%', '1 in 2']],
        ['each child has a 25% chance of being homozygous dominant and unaffected', ['25% unaffected', 'homozygous dominant']]
      ], 5, 'The condition is recessive, so the affected child is homozygous recessive cc. Both unaffected parents must be heterozygous carriers Cc, each hiding one recessive allele. A cross of Cc x Cc gives a genotype ratio of 1 CC : 2 Cc : 1 cc. Therefore each child has a 25% chance of being affected cc, a 50% chance of being an unaffected carrier Cc, and a 25% chance of being homozygous dominant CC and unaffected.', 'Name the genotypes of the parents and child, show the cross, then state the probabilities.', 'Key clue: unaffected parents with an affected child means both parents are carriers.'],
      recap: 'Pedigrees trace phenotypes through families; unaffected parents with an affected child show a recessive condition carried by two heterozygous parents.'
    },
    {
      id: 'sex-determination', sec: 'inheritance', sp: ['3.26', '3.27'], diff: 'core',
      title: 'Sex determination and sex chromosomes',
      summary: 'Use XX and XY sex chromosomes and a Punnett square to explain why the chance of a boy or girl is about 50%.',
      teach: 'In humans, sex is determined genetically by the sex chromosomes. A female has two X chromosomes, XX, while a male has one X and one Y, XY. The other 44 chromosomes in body cells are autosomes, so body cells have 46 chromosomes in total, or 23 pairs. During meiosis, a female produces eggs that each contain 22 autosomes plus one X chromosome. A male produces sperm that contain 22 autosomes plus either an X or a Y chromosome, in equal proportions. At fertilisation, an X-bearing sperm produces an XX zygote, which develops into a female. A Y-bearing sperm produces an XY zygote, which develops into a male. The baby s sex is therefore determined by the father s sperm, not the mother s egg. A Punnett square of XX x XY gives two XX and two XY combinations, so each child has a 50% chance of being female and a 50% chance of being male. Each birth is independent.',
      examples: [
        'Draw a Punnett square for a female XX and a male XY. Step 1 the egg always carries X. Step 2 sperm carry X or Y in equal numbers. Step 3 the offspring are XX, XX, XY and XY, so 50% female and 50% male.',
        'A couple already has two boys and is expecting a third child. Step 1 previous children do not change the sperm for the next pregnancy. Step 2 each fertilisation still has an equal chance of an X-bearing or Y-bearing sperm. Step 3 the probability of a girl is still 50%.',
        'A sperm contains 22 autosomes and one Y chromosome. Step 1 it was produced by meiosis in the father. Step 2 if it fertilises an X egg, the zygote is XY and develops into a male. Step 3 the zygote has 44 autosomes and two sex chromosomes, so 46 chromosomes in total.'
      ],
      terms: [
        ['sex chromosome', 'A chromosome that determines the sex of an organism, such as X and Y in humans.', 'sex chromosomes'],
        ['autosome', 'Any chromosome that is not a sex chromosome.', 'autosomes'],
        ['XX', 'The sex chromosome pair of a human female.', ''],
        ['XY', 'The sex chromosome pair of a human male.', '']
      ],
      facts: [
        ['What sex chromosomes does a human female have?', 'XX;two X chromosomes', 'Human females have two X chromosomes, XX.', 'Females have matching sex chromosomes.'],
        ['What sex chromosomes does a human male have?', 'XY;one X and one Y', 'Human males have one X and one Y chromosome, XY.', 'Males have one of each.'],
        ['Which parent determines the sex of a human baby?', 'the father;father;male parent', 'The father produces X-bearing and Y-bearing sperm, and the sperm determines the sex of the zygote.', 'Look at which parent makes two kinds of sex chromosome gametes.'],
        ['What is the probability that a human baby is a boy?', '50%;0.5;1 in 2;half', 'XX x XY gives two XX and two XY outcomes, so the probability of a boy is 50%.', 'Half the sperm carry Y.']
      ],
      calcs: [
        ['In a hospital, 400 babies are born. Based on the expected 50 : 50 sex ratio, how many boys are predicted?', 200, 'boys', 0.1, '200', 'Expected boys = 50% of 400 = 0.50 x 400 = 200 boys.', 'Half of the babies are expected to be boys.'],
        ['A sperm cell contains 23 chromosomes in total. If it carries a Y chromosome, how many autosomes does it contain?', 22, 'autosomes', 0.001, '22', 'Total = 23. One is the Y sex chromosome, so autosomes = 23 - 1 = 22.', 'Subtract the sex chromosome from the total.']
      ],
      choice: ['A couple already has three daughters. What is the probability that their next child is a son?', ['50%', '0%', '25%', '100%'], 0, 'Each fertilisation is independent. Half the father s sperm carry Y, so the probability of a son is always 50%.', 'Previous children do not affect the next sperm.'],
      written: ['Explain how sex is determined in humans. Use a genetic diagram in your answer. (5 marks)', [
        ['females have XX and males have XY sex chromosomes', ['XX', 'XY']],
        ['females produce eggs carrying X only', ['eggs', 'X only', 'X chromosome']],
        ['males produce sperm carrying X or Y in equal numbers', ['sperm', 'X or Y', 'equal numbers']],
        ['X sperm plus X egg gives XX female', ['XX female', 'X sperm', 'XX']],
        ['Y sperm plus X egg gives XY male', ['XY male', 'Y sperm', 'XY']],
        ['the father determines the sex of the child', ['father', 'sperm determines', 'male parent']],
        ['there is a 50% chance of each sex', ['50%', '1 in 2', 'equal chance']]
      ], 5, 'Human females have sex chromosomes XX and males have XY. A female produces eggs that all carry an X chromosome. A male produces sperm that carry either an X or a Y chromosome in equal numbers. An X-bearing sperm fertilising an X egg gives an XX zygote, which develops into a female. A Y-bearing sperm fertilising an X egg gives an XY zygote, which develops into a male. Therefore the father determines the sex of the child, with a 50% chance of each sex at each birth.', 'Show the parental sex chromosomes, gametes, the two zygote outcomes and the 50 : 50 ratio.', 'XX female, XY male; sperm carry X or Y.'],
      recap: 'Human sex is determined by XX (female) and XY (male) sex chromosomes; X-bearing or Y-bearing sperm give a 50 : 50 chance at each birth.'
    },
    {
      id: 'mitosis', sec: 'inheritance', sp: ['3.28', '3.29'], diff: 'core',
      title: 'Mitosis, the cell cycle and identical cells',
      summary: 'Describe mitosis and the cell cycle, and explain why body cells need genetically identical copies.',
      teach: 'Mitosis is nuclear division that produces two daughter cells with exactly the same number of chromosomes as the parent cell. Before mitosis, the cell grows and duplicates all its DNA during interphase, so each chromosome consists of two identical copies. During mitosis, the duplicated chromosomes line up and separate so that one complete set goes to each pole. The cell then divides to form two genetically identical diploid daughter cells. Mitosis is needed for growth, for repairing damaged tissues, and for replacing worn-out cells such as skin and red blood cells. It is also used in asexual reproduction, for example when a strawberry plant produces runners or a bacterium divides by binary fission. Because the daughter cells receive identical copies of every chromosome, they have the same genes and normally the same phenotype as the parent cell. Cancer happens when mitosis is uncontrolled and cells divide too often.',
      examples: [
        'A root tip cell has 14 chromosomes. Step 1 DNA replicates before mitosis, so each chromosome is doubled. Step 2 the copies separate equally into two nuclei. Step 3 each daughter cell receives 14 chromosomes and is genetically identical to the parent.',
        'A cut in the skin heals. Step 1 cells near the wound divide by mitosis. Step 2 DNA is copied first so each new cell gets a complete set of chromosomes. Step 3 the new cells are identical and replace the damaged tissue.',
        'A cell culture starts with 100 cells. Step 1 after one round of mitosis there are 200 cells. Step 2 after two rounds there are 400 cells. Step 3 after three rounds there are 800 cells, because the population doubles each time.'
      ],
      terms: [
        ['mitosis', 'Cell division that produces two genetically identical diploid daughter cells for growth, repair or asexual reproduction.', 'mitotic'],
        ['cell cycle', 'The sequence of growth, DNA replication and cell division that a cell goes through.', ''],
        ['chromosome', 'A thread-like structure in the nucleus that carries DNA and genes.', 'chromosomes'],
        ['daughter cell', 'One of the two new cells produced when a parent cell divides.', 'daughter cells']
      ],
      facts: [
        ['How many daughter cells does mitosis produce?', '2;two', 'Mitosis produces two daughter cells.', 'One cell divides into two.'],
        ['Are the daughter cells from mitosis genetically identical to each other?', 'yes;genetically identical', 'Mitosis produces two genetically identical daughter cells.', 'Mitosis copies the chromosomes exactly.'],
        ['What must happen to DNA before mitosis?', 'it is duplicated;DNA replication;it is copied', 'DNA is replicated during interphase before mitosis so each daughter cell gets a full set of chromosomes.', 'Each chromosome needs two identical copies first.'],
        ['Give one reason why mitosis is important in humans.', 'growth;repair of tissues;replacing cells;repair', 'Mitosis is needed for growth, repair of damaged tissues and replacing worn-out cells.', 'Think about growth and healing a cut.']
      ],
      calcs: [
        ['A body cell has 14 chromosomes and divides by mitosis. How many chromosomes are in each daughter cell?', 14, 'chromosomes', 0.001, '14', 'Mitosis keeps the chromosome number the same, so each daughter cell has 14 chromosomes.', 'Mitosis produces identical diploid cells.'],
        ['A cell culture starts with 100 cells. After three rounds of mitosis, how many cells are present?', 800, 'cells', 0.1, '800', 'Each round doubles the cells: 100 x 2 = 200, then 400, then 800. In short, 100 x 2^3 = 800 cells.', 'Double the number three times.']
      ],
      choice: ['Which statement about mitosis is correct?', ['It produces two genetically identical diploid cells and is used for growth and repair.', 'It produces four genetically different haploid gametes.', 'It halves the chromosome number to produce sex cells.', 'It produces two cells with half the parent cell chromosomes.'], 0, 'Mitosis produces two genetically identical diploid cells for growth, repair and asexual reproduction. Meiosis produces four genetically different haploid gametes.', 'Mitosis keeps the chromosome number the same and makes identical copies.'],
      written: ['Describe what happens in mitosis and explain why it is important. (5 marks)', [
        ['DNA is replicated before division', ['DNA is replicated', 'DNA is copied', 'duplicated']],
        ['chromosomes line up and separate', ['chromosomes line up', 'separate', 'chromosomes separate']],
        ['one complete set of chromosomes goes to each daughter cell', ['complete set', 'each daughter cell', 'chromosomes']],
        ['two genetically identical diploid daughter cells are produced', ['two genetically identical', 'diploid', 'daughter cells']],
        ['used for growth', ['growth']],
        ['used for repair or replacement of cells', ['repair', 'replacing', 'replace']],
        ['used in asexual reproduction', ['asexual reproduction', 'asexual']]
      ], 4, 'Before mitosis, DNA is replicated so each chromosome has two identical copies. During mitosis the chromosomes line up and separate, and one complete set of chromosomes goes to each pole. The cell divides to produce two genetically identical diploid daughter cells. Mitosis is important for growth, for repairing damaged tissues and replacing worn-out cells, and for asexual reproduction.', 'Include DNA replication, chromosome separation and the two identical diploid daughter cells, then give uses.', 'DNA copies first, chromosomes separate, two identical cells result.'],
      recap: 'Mitosis is the cell cycle division that produces two genetically identical diploid daughter cells for growth, repair and asexual reproduction.'
    },
    {
      id: 'meiosis', sec: 'inheritance', sp: ['3.30'], diff: 'core',
      title: 'Meiosis and the formation of gametes',
      summary: 'Explain how meiosis halves the chromosome number and produces four genetically different haploid gametes.',
      teach: 'Meiosis is a type of cell division that takes place in the reproductive organs: in the testes and ovaries in humans, and in the anthers and ovules of plants. It produces gametes such as sperm, eggs and pollen. A diploid parent cell has two sets of chromosomes, one from each parent. Before meiosis, DNA replicates once, but the cell divides twice. In the first division, homologous chromosomes pair up and separate; in the second division, the sister chromatids separate. This produces four haploid daughter cells, each with half the chromosome number of the parent cell. Meiosis increases genetic variation in two main ways: crossing over between homologous chromosomes swaps alleles, and independent assortment means homologous pairs line up and separate in random combinations. Also, mutations can create new alleles. Because of meiosis, each gamete is genetically different, and fertilisation combines two gametes to restore the diploid number.',
      examples: [
        'A human cell in the ovary has 46 chromosomes. Step 1 meiosis halves the chromosome number. Step 2 the egg receives 23 chromosomes, one from each homologous pair. Step 3 when a sperm with 23 chromosomes fertilises the egg, the zygote has 46 chromosomes again.',
        'A flowering plant has 32 chromosomes in its leaf cells. Step 1 meiosis occurs in the anthers and ovules. Step 2 each pollen grain and ovule nucleus receives 16 chromosomes. Step 3 fertilisation restores the diploid number to 32 in the zygote.',
        'Two cells undergo meiosis. Why are the gametes different? Step 1 crossing over swaps sections of homologous chromosomes, creating new allele combinations. Step 2 homologous pairs line up independently in the first division. Step 3 the four resulting gametes carry different mixtures of alleles.'
      ],
      terms: [
        ['meiosis', 'Cell division that halves the chromosome number to produce four genetically different haploid gametes.', 'meiotic'],
        ['gamete', 'A sex cell such as sperm, egg or pollen grain that carries a haploid set of chromosomes.', 'gametes'],
        ['crossing over', 'The exchange of sections of homologous chromosomes during meiosis, which creates new allele combinations.', 'cross-over'],
        ['haploid', 'Having one set of chromosomes, the number found in gametes.', 'haploid cell']
      ],
      facts: [
        ['How many daughter cells does meiosis produce?', '4;four', 'Meiosis produces four daughter cells, each a haploid gamete.', 'Two divisions take place.'],
        ['Are gametes produced by meiosis haploid or diploid?', 'haploid;haploid cells', 'Meiosis halves the chromosome number, so gametes are haploid.', 'They have one set of chromosomes.'],
        ['Name one process during meiosis that increases genetic variation.', 'crossing over;independent assortment;mutation', 'Crossing over and independent assortment shuffle alleles, increasing genetic variation.', 'Sections of chromosomes can swap, and pairs line up randomly.'],
        ['Where does meiosis happen in a human male?', 'testes;testes (testis);testis', 'Meiosis produces sperm in the testes.', 'Think of where sperm are made.']
      ],
      calcs: [
        ['A human body cell has 46 chromosomes. How many chromosomes are in a sperm cell produced by meiosis?', 23, 'chromosomes', 0.001, '23', 'Meiosis halves the chromosome number: 46 / 2 = 23 chromosomes.', 'Divide the body cell number by 2.'],
        ['A plant has 32 chromosomes in its body cells. How many chromosomes are in each pollen grain nucleus produced by meiosis?', 16, 'chromosomes', 0.001, '16', 'Pollen grains are gametes produced by meiosis, so the number is halved: 32 / 2 = 16 chromosomes.', 'A gamete has half the body cell chromosome number.']
      ],
      choice: ['Which statement describes a result of meiosis?', ['Four genetically different haploid gametes are produced.', 'Two genetically identical diploid cells are produced.', 'Two genetically different diploid cells are produced.', 'Four genetically identical haploid gametes are produced.'], 0, 'Meiosis gives four haploid gametes that differ genetically because of crossing over, independent assortment and mutations.', 'Meiosis gives four cells, not two, and the cells are haploid and different.'],
      written: ['Describe meiosis and explain how it produces genetic variation. (5 marks)', [
        ['meiosis occurs in reproductive organs such as testes and ovaries', ['testes', 'ovaries', 'reproductive organs', 'anthers']],
        ['DNA replicates once and the cell divides twice', ['DNA replicates', 'divides twice', 'two divisions']],
        ['homologous chromosomes separate in the first division', ['homologous', 'separate']],
        ['four haploid daughter cells are produced', ['four haploid', 'haploid daughter cells', 'gametes']],
        ['crossing over swaps sections between homologous chromosomes', ['crossing over', 'swap', 'exchange sections']],
        ['independent assortment gives random combinations of chromosomes', ['independent assortment', 'random combinations', 'random']],
        ['gametes are genetically different', ['genetically different', 'variation']],
        ['fertilisation restores the diploid number', ['fertilisation', 'diploid number']]
      ], 4, 'Meiosis takes place in the reproductive organs such as the testes and ovaries. DNA replicates once and the cell divides twice. In the first division homologous chromosomes separate, and in the second division the chromatids separate, producing four haploid daughter cells called gametes. Variation is produced by crossing over, where homologous chromosomes exchange sections, and by independent assortment, where homologous pairs line up in random combinations. The gametes are therefore genetically different, and fertilisation restores the diploid chromosome number.', 'Include the two divisions, four haploid cells, crossing over and independent assortment.', 'Two divisions, halved chromosome number, crossing over and independent assortment.'],
      recap: 'Meiosis halves the chromosome number in two divisions to make four genetically different haploid gametes, increasing variation by crossing over and independent assortment.'
    },
    {
      id: 'diploid-haploid', sec: 'inheritance', sp: ['3.31', '3.32'], diff: 'core',
      title: 'Diploid, haploid and fertilisation',
      summary: 'Use diploid and haploid chromosome numbers, explain how fertilisation restores the diploid number and why random fusion adds variation.',
      teach: 'Diploid cells have two sets of chromosomes, one inherited from each parent; their chromosome number is written as 2n. In humans the diploid number is 46. Haploid cells have one set of chromosomes, written as n, and the human haploid number is 23. Body cells are diploid, while gametes made by meiosis are haploid. Fertilisation is the fusion of a haploid sperm or pollen nucleus with a haploid egg nucleus. The two sets of chromosomes combine so the zygote is diploid again and has the same chromosome number as the parents. In humans, 23 + 23 = 46. If gametes were diploid, the zygote would have too many chromosomes. Fertilisation also increases variation because any one sperm can fuse with any one egg, and each gamete is genetically different. The random fusion of gametes produces new combinations of alleles in the offspring.',
      examples: [
        'A cat has 38 chromosomes in its body cells. Step 1 body cells are diploid, so 2n = 38. Step 2 meiosis produces haploid gametes, so n = 19. Step 3 fertilisation combines 19 + 19 = 38, restoring the diploid number in the kitten.',
        'A plant gamete has 12 chromosomes. Step 1 the gamete is haploid, n = 12. Step 2 fertilisation joins two haploid nuclei, so the zygote has 2n = 24 chromosomes. Step 3 all the plant s body cells produced by mitosis will also have 24 chromosomes.',
        'Two parents each produce millions of genetically different gametes. Step 1 any sperm or pollen nucleus can fertilise any egg or ovule nucleus. Step 2 random fusion creates many possible allele combinations. Step 3 this adds variation in the offspring, which is important for natural selection.'
      ],
      terms: [
        ['diploid', 'Having two sets of chromosomes, one from each parent, written as 2n.', 'diploid cell'],
        ['haploid', 'Having one set of chromosomes, as in gametes, written as n.', 'haploid cell'],
        ['fertilisation', 'The fusion of two haploid gamete nuclei to form a diploid zygote.', 'fertilization'],
        ['zygote', 'The diploid cell formed when two gametes fuse at fertilisation.', 'zygotes']
      ],
      facts: [
        ['Is a human body cell haploid or diploid?', 'diploid;diploid (2n)', 'Body cells have two sets of chromosomes, so they are diploid.', 'Body cells have two sets, one from each parent.'],
        ['What is the haploid chromosome number in humans?', '23', 'Human gametes have 23 chromosomes, half the diploid number of 46.', 'Half of 46.'],
        ['What happens to the chromosome number at fertilisation?', 'it restores the diploid number;the two haploid sets combine;23 + 23 = 46;it becomes diploid', 'Fertilisation joins two haploid nuclei so the zygote has the diploid number again.', 'Two haploid sets make one diploid set.'],
        ['How does random fertilisation increase variation?', 'any sperm can fuse with any egg;random combinations of gametes;new allele combinations', 'Any two genetically different gametes can fuse, producing new combinations of alleles in the offspring.', 'Think about mixing gametes at random.']
      ],
      calcs: [
        ['A gamete from an organism contains 19 chromosomes. How many chromosomes are in its diploid body cells?', 38, 'chromosomes', 0.001, '38', 'Diploid number = 2 x haploid number = 2 x 19 = 38 chromosomes.', 'Double the haploid number.'],
        ['A body cell has 40 chromosomes. How many chromosomes are in each gamete produced by meiosis?', 20, 'chromosomes', 0.001, '20', 'Haploid number = diploid number / 2 = 40 / 2 = 20 chromosomes.', 'Halve the diploid number.']
      ],
      choice: ['A zygote is formed when a sperm with 23 chromosomes fertilises an egg. How many chromosomes does the zygote have?', ['46', '23', '92', '12'], 0, 'Fertilisation combines the haploid sperm and egg nuclei: 23 + 23 = 46 chromosomes, restoring the diploid number.', 'Add the two haploid numbers.'],
      written: ['Explain the terms diploid and haploid, and describe what happens to chromosome numbers at fertilisation. (5 marks)', [
        ['diploid means two sets of chromosomes', ['two sets of chromosomes', '2n', 'two sets']],
        ['haploid means one set of chromosomes', ['one set of chromosomes', 'n', 'one set']],
        ['body cells are diploid and gametes are haploid', ['body cells are diploid', 'gametes are haploid', 'gametes']],
        ['meiosis halves the chromosome number to make haploid gametes', ['meiosis', 'halves', 'half the chromosome number']],
        ['fertilisation fuses two haploid gamete nuclei', ['fertilisation', 'fuse', 'two haploid']],
        ['the zygote is diploid with the original chromosome number restored', ['zygote is diploid', 'restores', 'diploid number']],
        ['for example human 23 + 23 = 46', ['23', '46']],
        ['random fusion of gametes increases variation', ['random fusion', 'variation', 'new combinations']]
      ], 5, 'Diploid cells have two sets of chromosomes, written 2n, while haploid cells have one set, written n. Body cells are diploid and gametes produced by meiosis are haploid. Meiosis halves the chromosome number, so human gametes have 23 chromosomes. At fertilisation, two haploid gamete nuclei fuse, so the zygote is diploid again with 46 chromosomes restored. The random fusion of genetically different gametes also increases variation.', 'Define both terms, say which cells are which, then explain the sum at fertilisation.', '2n diploid, n haploid; fertilisation restores 2n; random fusion adds variation.'],
      recap: 'Diploid cells have two chromosome sets and haploid gametes have one; fertilisation fuses two haploid nuclei to restore the diploid number and adds variation.'
    },
    {
      id: 'variation', sec: 'inheritance', sp: ['3.33'], diff: 'core',
      title: 'Variation: genetic, environmental and how it is measured',
      summary: 'Distinguish genetic and environmental variation, and continuous and discontinuous data, with examples.',
      teach: 'Variation means the differences between individuals of the same species. Genetic variation comes from different alleles. It arises from mutations, from meiosis (crossing over and independent assortment) and from the random fusion of gametes at fertilisation. Environmental variation comes from differences in surroundings, diet, exercise, temperature or exposure to disease. Most characteristics, such as height and mass, are affected by both genes and environment. Continuous variation shows a range of values between two extremes, for example height or leaf length, and usually results from many genes plus environment. Discontinuous variation places individuals into distinct categories with no intermediate values, for example blood group, eye colour in simple cases, or whether a pea plant is tall or short. It is usually controlled by one or a few genes. Data can be plotted as a histogram or line graph for continuous variation, or as a bar chart for discontinuous categories.',
      examples: [
        'Two identical twins are separated at birth and grow up with different diets. Step 1 their genes are identical because they came from one zygote. Step 2 one twin is taller and heavier as an adult. Step 3 the differences are environmental, caused mainly by diet and lifestyle.',
        'A student records the number of spots on ladybirds. Step 1 the counts are 2, 4, 6 or 8 spots. Step 2 the values fall into distinct categories with no 3.5 spots. Step 3 this is discontinuous variation controlled by alleles.',
        'A class measures 40 bean seedlings after two weeks. Step 1 heights range from 6 cm to 14 cm, with many values in between. Step 2 the data form a continuous distribution. Step 3 both genes and growing conditions such as light and water contribute to this continuous variation.'
      ],
      terms: [
        ['variation', 'The differences in characteristics between individuals of the same species.', ''],
        ['genetic variation', 'Differences between organisms caused by different alleles or genes, arising from mutation, meiosis and random fertilisation.', 'inherited variation'],
        ['continuous variation', 'Variation showing a range of values between extremes, such as height or mass.', ''],
        ['discontinuous variation', 'Variation in which individuals fall into distinct categories with no values in between, such as blood group.', '']
      ],
      facts: [
        ['Name one source of genetic variation.', 'mutation;meiosis;crossing over;independent assortment;random fertilisation', 'Mutations, meiosis and the random fusion of gametes all create genetic variation.', 'Think about how alleles can change or be shuffled.'],
        ['Give one example of environmental variation.', 'diet;exercise;light;temperature;water;disease;lifestyle;surroundings', 'Environmental factors such as diet, exercise, light, temperature and disease cause differences between organisms with similar genes.', 'It comes from surroundings or lifestyle, not alleles.'],
        ['Is blood group continuous or discontinuous variation?', 'discontinuous;discontinuous variation', 'Blood groups fall into separate categories, so blood group is discontinuous variation.', 'There are no in-between blood group values.'],
        ['Are identical twins genetically identical?', 'yes;genetically identical', 'Identical twins develop from one fertilised egg, so they have the same genes.', 'They come from a single zygote.']
      ],
      calcs: [
        ['A student records 40 bean seedlings: 10 are tall and 30 are short. What percentage of the seedlings are tall?', 25, '%', 0.1, '25', 'Percentage tall = 10 / 40 x 100 = 25%.', 'Divide the number tall by the total and multiply by 100.'],
        ['Identical twins are raised in different homes. One adult twin is 150 cm tall and the other is 162 cm tall. What is the difference in height?', 12, 'cm', 0.1, '12', 'Difference = 162 - 150 = 12 cm. Since the twins have identical genes, this difference is environmental.', 'Subtract the shorter height from the taller height.']
      ],
      choice: ['Which pair is an example of discontinuous variation?', ['ABO blood group', 'Height in humans', 'Mass of tomato fruits', 'Volume of milk produced by cows'], 0, 'ABO blood group gives distinct categories A, B, AB and O, so it is discontinuous. Height, fruit mass and milk volume show ranges of values, so they are continuous.', 'Discontinuous variation has separate categories, no in-between values.'],
      written: ['Explain the difference between genetic and environmental variation, and between continuous and discontinuous variation. Give one example of each. (5 marks)', [
        ['genetic variation is caused by different alleles or genes', ['different alleles', 'genes', 'inherited']],
        ['comes from mutation, meiosis or random fertilisation', ['mutation', 'meiosis', 'random fertilisation', 'crossing over']],
        ['environmental variation is caused by surroundings, diet or lifestyle', ['environment', 'diet', 'surroundings', 'lifestyle']],
        ['continuous variation shows a range of values between two extremes', ['range of values', 'continuous', 'between two extremes']],
        ['example of continuous variation such as height or mass', ['height', 'mass', 'leaf length']],
        ['discontinuous variation gives distinct categories with no in-between values', ['distinct categories', 'discontinuous', 'no in-between']],
        ['example of discontinuous variation such as blood group', ['blood group', 'eye colour', 'tall or short']]
      ], 5, 'Genetic variation is caused by different alleles or genes. It comes from mutation, meiosis (crossing over and independent assortment) and the random fusion of gametes. Environmental variation is caused by differences in surroundings, diet, exercise or lifestyle. Continuous variation shows a range of values between two extremes, such as human height or fruit mass, and is usually polygenic and affected by the environment. Discontinuous variation gives distinct categories with no in-between values, such as ABO blood group or whether a pea plant is tall or short, and is usually controlled by one or a few genes.', 'Define both pairs of terms and give one clear example for each type of variation.', 'Genetic vs environmental cause; continuous = range, discontinuous = categories.'],
      recap: 'Variation is genetic (alleles, mutation, meiosis, random fertilisation) or environmental (surroundings and lifestyle); continuous variation gives a range, discontinuous variation gives separate categories.'
    },
    {
      id: 'mutation', sec: 'inheritance', sp: ['3.34'], diff: 'core',
      title: 'Mutations and mutagens',
      summary: 'Define mutation and mutagen, distinguish somatic and gamete mutations, and explain why only gamete mutations are inherited.',
      teach: 'A mutation is a random change in the DNA base sequence of a gene or chromosome. Mutations happen spontaneously, for example when DNA is copied inaccurately during cell division, or they can be increased by mutagens. Mutagens are agents that increase the mutation rate, including ionising radiation such as X-rays and gamma rays, and certain chemicals such as tobacco tar or some cancer drugs. A mutation in a body (somatic) cell can affect that cell and any cells it divides to make, which may lead to cancer, but it cannot be passed to offspring. A mutation in a gamete or in a cell that makes gametes can be inherited if that gamete takes part in fertilisation. Mutations can be harmful, beneficial or neutral. Most have no effect, some change proteins in harmful ways such as causing sickle cell anaemia, and a few produce new alleles that may help an organism survive. Mutations are the original source of new alleles and therefore of genetic variation.',
      examples: [
        'A skin cell is exposed to ultraviolet radiation and its DNA changes. Step 1 this is a somatic mutation in a body cell. Step 2 the mutation may be passed to daughter cells when the skin cell divides. Step 3 it cannot be passed to the person s children because sperm and egg cells are not affected.',
        'A mutation occurs in a sperm cell. Step 1 if this sperm fertilises an egg, every cell in the child starts with the mutation. Step 2 the mutation may therefore affect the child s phenotype. Step 3 the child may pass the mutation on to future generations.',
        'A gene has 600 DNA bases and one base is substituted. Step 1 599 bases are unchanged. Step 2 because DNA is read in codons of three bases, a single change may alter one amino acid. Step 3 this may or may not change the protein function, depending on where the change is and which amino acid results.'
      ],
      terms: [
        ['mutation', 'A random change in the DNA base sequence of a gene or chromosome.', 'mutations'],
        ['mutagen', 'An agent such as ionising radiation or a chemical that increases the rate of mutation.', 'mutagens'],
        ['somatic mutation', 'A mutation in a body cell that cannot be inherited by offspring.', 'somatic'],
        ['gamete mutation', 'A mutation in a sex cell that can be inherited by offspring if that gamete takes part in fertilisation.', 'gametic mutation']
      ],
      facts: [
        ['What is a mutation?', 'a random change in DNA;a change in the base sequence;change in DNA', 'A mutation is a random change in the DNA base sequence.', 'It is a change in the genetic code.'],
        ['Name one mutagen.', 'X-rays;ionising radiation;gamma rays;radiation;tobacco tar;chemicals', 'Ionising radiation and certain chemicals are mutagens that increase the mutation rate.', 'Think of radiation or chemicals in cigarette smoke.'],
        ['Which type of mutation can be passed on to offspring?', 'a mutation in a gamete;a gamete mutation;gamete;germ cell mutation;sex cell mutation', 'Only mutations in gametes or cells that form gametes can be inherited.', 'It must be in a sperm, egg or pollen cell.'],
        ['What is the original source of new alleles?', 'mutation;mutations', 'Mutations create new alleles and are therefore the original source of genetic variation.', 'New alleles do not come from crossing over; that only shuffles existing alleles.']
      ],
      calcs: [
        ['A gene contains 600 DNA bases. If one base is substituted, how many bases remain unchanged?', 599, 'bases', 0.001, '599', 'Unchanged bases = 600 - 1 = 599 bases.', 'Subtract the one changed base from the total.'],
        ['A mutation occurs in 1 out of every 100,000 births. How many mutations are expected in 2,000,000 births?', 20, 'mutations', 0.01, '20', 'Number = 2,000,000 / 100,000 = 20 mutations.', 'Divide the total number of births by the rate denominator.']
      ],
      choice: ['Why can a mutation in a sperm cell be inherited but a mutation in a skin cell cannot?', ['Sperm are gametes that join with an egg at fertilisation, while skin cells do not form offspring.', 'Skin cells divide faster than sperm so mutations are lost.', 'Sperm mutations only affect the father, not the child.', 'Skin cell mutations are not real mutations.'], 0, 'A sperm is a gamete, so its DNA is passed to the zygote at fertilisation. A mutation in a skin cell stays in that cell lineage and does not enter the gametes.', 'Inheritance passes through gametes, not body cells.'],
      written: ['Explain what a mutation is and why a mutation in a body cell is not inherited while a mutation in a gamete can be. (4 marks)', [
        ['a mutation is a random change in the DNA base sequence', ['random change', 'DNA base sequence', 'base sequence']],
        ['mutations can happen spontaneously or be caused by mutagens such as radiation', ['spontaneous', 'mutagen', 'radiation']],
        ['body cells are not gametes so their mutations cannot be passed to offspring', ['body cells are not gametes', 'not passed to offspring', 'cannot be inherited']],
        ['gametes such as sperm and egg can fuse at fertilisation', ['gametes', 'sperm and egg', 'fertilisation']],
        ['the mutated gamete can form a zygote and pass the allele to the child', ['zygote', 'allele to the child', 'offspring']],
        ['gamete mutations are the source of inherited genetic variation', ['variation', 'new alleles', 'source']]
      ], 4, 'A mutation is a random change in the DNA base sequence. It can happen spontaneously or be caused by mutagens such as ionising radiation or chemicals. A mutation in a body cell affects only that cell and its daughter cells, so it cannot be passed to offspring because body cells are not gametes. A mutation in a gamete such as a sperm or egg can be present in the zygote at fertilisation and is then copied into the child s cells, so it is inherited and can add to genetic variation.', 'Say what a mutation is, then explain inheritance must go through gametes.', 'Body cell mutation = not inherited; gamete mutation = inherited.'],
      recap: 'A mutation is a random DNA change, often spontaneous or caused by mutagens; only mutations in gametes can be inherited and they are the source of new alleles.'
    },
    {
      id: 'mutation-protein', sec: 'inheritance', sp: ['3.35B'], diff: 'stretch',
      title: 'How mutations change proteins and phenotypes',
      summary: 'Trace a DNA mutation through mRNA codons to a changed amino acid sequence, protein shape and phenotype, using sickle cell anaemia.',
      teach: 'A gene codes for the order of amino acids in a polypeptide. The DNA bases are read in codons of three, so a mutation can change one or more codons in the mRNA. A substitution swaps one base for another and may change one amino acid. An insertion or deletion adds or removes a base and can shift the reading frame, changing every amino acid after the mutation. Because the amino acid sequence determines how the polypeptide folds, even one changed amino acid can alter the shape of the protein. If the protein is an enzyme, the active site may no longer fit the substrate. If it is a structural or carrier protein, its function may be affected. Sickle cell anaemia is the standard example: a mutation in the gene for the beta chain of haemoglobin substitutes one amino acid, valine instead of glutamic acid. The altered haemoglobin molecules stick together in low oxygen, so red blood cells become sickle-shaped, carry less oxygen and can block capillaries. The mutation can be harmful, neutral or occasionally beneficial, for example heterozygotes have some resistance to malaria.',
      examples: [
        'A base substitution changes one codon in the mRNA. Step 1 the original codon coded for amino acid 6, glutamic acid. Step 2 the changed codon codes for valine instead. Step 3 the amino acid sequence is slightly different, so haemoglobin folds differently in low oxygen and red blood cells sickle.',
        'An insertion adds one extra base near the start of a gene. Step 1 the reading frame shifts by one base from that point. Step 2 every codon after the insertion is read differently, so many amino acids change. Step 3 the protein is usually very different and may not work at all.',
        'A mutation changes one amino acid in an enzyme, but the new amino acid has similar properties and is far from the active site. Step 1 the amino acid sequence changes slightly. Step 2 the overall folding and active site shape stay almost the same. Step 3 the phenotype may be unchanged, so the mutation is neutral for that organism in its environment.'
      ],
      terms: [
        ['amino acid sequence', 'The order of amino acids in a polypeptide chain, coded by the DNA base sequence.', 'order of amino acids'],
        ['sickle cell anaemia', 'An inherited condition caused by a mutation in the haemoglobin gene that makes red blood cells sickle-shaped.', 'sickle cell;Sickle cell anaemia'],
        ['haemoglobin', 'The oxygen-carrying protein inside red blood cells.', 'hemoglobin'],
        ['active site', 'The part of an enzyme with a specific shape that binds to its substrate.', '']
      ],
      facts: [
        ['What determines the order of amino acids in a protein?', 'the order of bases in DNA;the DNA base sequence;base sequence', 'The sequence of bases in DNA codes for the sequence of amino acids in the polypeptide.', 'Genes are sections of DNA with a base sequence.'],
        ['What happens to a protein if the amino acid sequence changes?', 'its shape may change;it may fold differently;the shape and function may change;it can change shape', 'Changing the amino acid sequence can change how the polypeptide folds, altering the shape and therefore the function of the protein.', 'Shape depends on the sequence of amino acids.'],
        ['Which condition is caused by a mutation in the haemoglobin gene?', 'sickle cell anaemia;sickle cell', 'Sickle cell anaemia is caused by a mutation that changes one amino acid in the beta chain of haemoglobin.', 'It affects the shape of red blood cells.'],
        ['A mutation that changes an enzyme active site is likely to have what effect?', 'the substrate no longer fits;the enzyme cannot catalyse the reaction;it loses its function', 'If the active site shape changes, the substrate cannot bind properly, so the enzyme cannot catalyse the reaction.', 'Think about lock and key.']
      ],
      calcs: [
        ['A protein contains 300 amino acids. If one amino acid is changed by a mutation, what percentage of the amino acids is changed? Give your answer to 2 decimal places.', 0.33, '%', 0.01, '0.33', 'Fraction changed = 1 / 300 = 0.00333. Percentage = 0.00333 x 100 = 0.33%.', 'Divide 1 by 300, then multiply by 100.'],
        ['A coding region contains 630 DNA bases. How many amino acids does this region code for?', 210, 'amino acids', 0.1, '210', 'Each amino acid is coded by a codon of 3 bases. Number = 630 / 3 = 210 amino acids.', 'Divide the number of bases by 3.']
      ],
      choice: ['A mutation changes one base in the haemoglobin gene. Why does this alter the red blood cell shape?', ['The amino acid sequence changes, altering haemoglobin shape so molecules stick together in low oxygen.', 'The mutation removes the nucleus from the red blood cell.', 'The mutation stops all respiration in the red blood cell.', 'The mutation changes the cell wall of the red blood cell.'], 0, 'A changed base can change a codon, so a different amino acid is inserted. The changed haemoglobin folds differently and sticks together in low oxygen, making red blood cells sickle-shaped.', 'Follow the path: base change, amino acid change, protein shape change, cell shape change.'],
      written: ['Explain how a gene mutation can lead to a change in an organism s phenotype. Use sickle cell anaemia as an example. (5 marks)', [
        ['a mutation changes the DNA base sequence', ['mutation', 'DNA base sequence', 'base sequence']],
        ['this changes the mRNA codon', ['mRNA', 'codon']],
        ['a different amino acid may be inserted into the polypeptide', ['amino acid', 'different amino acid']],
        ['the amino acid sequence changes how the protein folds and its shape', ['amino acid sequence', 'folds', 'shape']],
        ['in sickle cell anaemia, haemoglobin has one changed amino acid', ['haemoglobin', 'one changed amino acid', 'one amino acid']],
        ['the altered haemoglobin sticks together in low oxygen', ['low oxygen', 'sticks together', 'altered haemoglobin']],
        ['red blood cells become sickle-shaped and carry less oxygen', ['sickle-shaped', 'sickle', 'less oxygen']],
        ['this changes the phenotype and may be harmful, neutral or beneficial', ['phenotype', 'harmful', 'beneficial', 'neutral']]
      ], 5, 'A mutation changes the DNA base sequence of a gene, which changes the mRNA codon and can insert a different amino acid into the polypeptide. The altered amino acid sequence may change how the protein folds, so its shape and function change. In sickle cell anaemia, one amino acid in the haemoglobin protein is changed. The altered haemoglobin sticks together in low oxygen levels, so red blood cells become sickle-shaped, carry less oxygen and can block capillaries. This changes the phenotype; the effect of a mutation can be harmful, neutral or beneficial.', 'Link base change to amino acid change to protein shape to phenotype, then give the sickle cell example.', 'Base -> codon -> amino acid -> shape -> phenotype; sickle cell haemoglobin.'],
      recap: 'A DNA mutation can change codons and the amino acid sequence, altering protein folding and phenotype, as in sickle cell anaemia where haemoglobin becomes abnormal.'
    },
    {
      id: 'mutation-effects-mutagens', sec: 'inheritance', sp: ['3.36B', '3.37B'], diff: 'stretch',
      title: 'Effects of mutations and mutagens',
      summary: 'Evaluate harmful, neutral and beneficial mutations, describe mutagens and explain the role of mutation in natural selection.',
      teach: 'Mutations can have different effects on phenotype. A harmful mutation changes a protein so it works less well or not at all, for example causing a genetic disease or cancer. A neutral mutation has no effect on the phenotype, often because it occurs in a non-coding region or changes an amino acid without altering the protein function. A beneficial mutation gives an organism an advantage in its environment, for example antibiotic resistance in bacteria or camouflage colour in insects. Mutagens are agents that increase the mutation rate. They include ionising radiation such as X-rays, gamma rays and ultraviolet light, certain chemicals such as tobacco tar and some chemotherapy drugs, and some viruses. Cancer develops when mutations affect genes that control cell division, so mitosis becomes uncontrolled and a tumour grows. Mutations are random and not directed by need. They are important because they create new alleles and therefore new variation, on which natural selection can act over many generations.',
      examples: [
        'A mutation makes a bacteria cell resistant to an antibiotic. Step 1 the mutation occurs randomly before the antibiotic is present. Step 2 when the antibiotic is used, only resistant bacteria survive and reproduce. Step 3 the resistant allele becomes more common because it is beneficial in that environment.',
        'Ultraviolet light damages DNA in skin cells and causes cancer. Step 1 UV is a mutagen that increases the mutation rate. Step 2 mutations in genes controlling cell division accumulate. Step 3 mitosis becomes uncontrolled and a malignant tumour forms.',
        'A mutation occurs in a non-coding part of DNA. Step 1 the base sequence changes but no protein is altered. Step 2 the phenotype is unchanged. Step 3 the mutation is neutral, although it still adds variation at DNA level.'
      ],
      terms: [
        ['phenotype variation', 'Differences in the visible or measurable characteristics between individuals.', 'variation'],
        ['carcinogen', 'A mutagen that can cause cancer, such as tobacco tar or ionising radiation.', 'carcinogens'],
        ['ionising radiation', 'High-energy radiation such as X-rays, gamma rays and ultraviolet light that can damage DNA and cause mutations.', 'ionizing radiation'],
        ['antibiotic resistance', 'A characteristic of bacteria that allows them to survive and grow in the presence of an antibiotic.', 'resistance']
      ],
      facts: [
        ['Name two types of mutagen.', 'ionising radiation and chemicals;radiation and chemicals;X-rays and tobacco tar;gamma rays and chemicals;UV and chemicals', 'Mutagens include ionising radiation such as X-rays and gamma rays, and chemicals such as tobacco tar.', 'Think of radiation and chemical substances.'],
        ['Are mutations directed by what an organism needs?', 'no;mutations are random;random', 'Mutations occur at random and are not controlled or directed by the organism s needs.', 'Mutations are random changes.'],
        ['What type of mutation is important as the source of new alleles for evolution?', 'beneficial mutation;mutation;beneficial', 'Mutations create new alleles. Beneficial ones can be selected for and increase in frequency over generations.', 'Evolution needs new alleles to select from.'],
        ['How do mutations in genes controlling cell division lead to cancer?', 'they cause uncontrolled mitosis;uncontrolled cell division;uncontrolled mitosis', 'Mutations in cell-cycle genes make cell division uncontrolled, so a tumour grows.', 'Cancer is uncontrolled cell division.']
      ],
      calcs: [
        ['A culture of 10,000 cells has a mutation rate of 1% after normal growth. After exposure to radiation, the mutation rate rises to 3%. How many extra mutated cells are produced after radiation?', 200, 'cells', 0.1, '200', 'Normal mutations = 1% of 10,000 = 100 cells. After radiation = 3% of 10,000 = 300 cells. Extra = 300 - 100 = 200 cells.', 'Find the number mutated in each case, then find the increase.'],
        ['A population of 50,000 bacteria contains 0.02% with a beneficial mutation. How many bacteria have the beneficial mutation?', 10, 'bacteria', 0.1, '10', 'Number = 0.02% of 50,000 = 0.0002 x 50,000 = 10 bacteria.', 'Change 0.02% to 0.0002 and multiply by 50,000.']
      ],
      choice: ['A bacterium develops a random mutation that makes it resistant to an antibiotic. What happens when the antibiotic is used?', ['The resistant bacterium survives and reproduces, so the resistance allele becomes more common.', 'The antibiotic causes the bacterium to mutate on purpose so it can survive.', 'All the bacteria are killed because mutations are always harmful.', 'The resistant bacterium turns into a virus.'], 0, 'The mutation is random and may be beneficial in the presence of the antibiotic. Resistant bacteria survive and reproduce, so natural selection increases the frequency of the resistance allele.', 'Random mutation plus selection by the antibiotic changes the population.'],
      written: ['Discuss the possible effects of mutations on an organism and explain how mutagens can increase the rate of mutation. (5 marks)', [
        ['mutations are random changes in DNA', ['random', 'DNA']],
        ['harmful mutations may reduce protein function or cause disease or cancer', ['harmful', 'disease', 'cancer', 'reduce protein function']],
        ['neutral mutations have no effect on the phenotype', ['neutral', 'no effect', 'phenotype']],
        ['beneficial mutations give an advantage such as resistance or camouflage', ['beneficial', 'advantage', 'resistance', 'camouflage']],
        ['mutagens increase the mutation rate', ['mutagens', 'increase the mutation rate', 'increase rate']],
        ['examples such as ionising radiation, UV light or tobacco tar', ['ionising radiation', 'radiation', 'UV', 'tobacco tar', 'chemicals']],
        ['mutagens such as tobacco tar can cause cancer', ['cancer', 'carcinogen']],
        ['mutations provide variation for natural selection', ['variation', 'natural selection', 'new alleles']]
      ], 5, 'Mutations are random changes in DNA. Harmful mutations may reduce protein function or cause genetic disease or cancer. Neutral mutations have no observable effect on the phenotype. Beneficial mutations give an organism an advantage in its environment, such as antibiotic resistance or camouflage. Mutagens are agents that increase the mutation rate, including ionising radiation such as X-rays and UV light, and chemicals such as tobacco tar, which are carcinogens. Mutagens can cause cancer by mutating genes that control cell division. Mutations are important because they create new alleles and variation for natural selection.', 'Cover harmful, neutral and beneficial effects, mutagens with examples, and the link to variation.', 'Harmful, neutral, beneficial; mutagens raise the rate; mutations supply variation.'],
      recap: 'Mutations can be harmful, neutral or beneficial, are random, and provide new variation for natural selection; mutagens such as radiation and tobacco tar increase mutation rate and can cause cancer.'
    },
    {
      id: 'darwin-natural-selection', sec: 'inheritance', sp: ['3.38'], diff: 'core',
      title: 'Darwin and natural selection',
      summary: 'Explain evolution by natural selection step by step and apply it to a named example such as the peppered moth.',
      teach: 'Charles Darwin proposed the theory of evolution by natural selection. Evolution is the change in the inherited characteristics of a population over many generations, often leading to new species. The theory is based on several observations. Individuals in a population show variation because of different alleles. Organisms produce more offspring than can survive, so there is competition for resources and some are eaten by predators. Individuals whose inherited characteristics make them better adapted to their environment are more likely to survive and reproduce, passing on their advantageous alleles. Over many generations, the frequency of those advantageous alleles increases in the population. The environment acts as the selection pressure, which can change when conditions change. Evidence includes fossils showing ancestors of living species and observations of natural selection in action, such as antibiotic resistance in bacteria and colour changes in peppered moths. Darwin s ideas were strengthened by the modern understanding of genetics and mutation.',
      examples: [
        'Peppered moths before the Industrial Revolution. Step 1 most moths were pale and camouflaged on lichen-covered tree trunks. Step 2 soot killed the lichen and blackened the trunks, making pale moths visible to birds. Step 3 dark mutant moths were better camouflaged, survived more and passed on the dark allele, so dark moths became common.',
        'Antibiotic resistance in bacteria. Step 1 a random mutation creates a resistance allele in a few bacteria. Step 2 when an antibiotic is used, susceptible bacteria die while resistant ones survive. Step 3 resistant bacteria reproduce rapidly and pass on the resistance allele, so the population becomes resistant over generations.',
        'Finches on the Galapagos Islands. Step 1 birds vary in beak size and shape. Step 2 during a drought, only large hard seeds remained, so birds with thicker beaks could eat and survive. Step 3 survivors reproduced and passed on thick-beak alleles, so the population became better adapted to hard seeds.'
      ],
      terms: [
        ['evolution', 'The change in inherited characteristics of a population over many generations, often leading to new species.', 'evolve'],
        ['natural selection', 'The process where organisms best adapted to their environment survive and reproduce more, passing on advantageous alleles.', ''],
        ['selection pressure', 'An environmental factor that affects which individuals survive and reproduce, such as predators or food supply.', 'selective pressure'],
        ['adaptation', 'An inherited characteristic that helps an organism survive and reproduce in its environment.', 'adapted']
      ],
      facts: [
        ['Who proposed the theory of evolution by natural selection?', 'Charles Darwin;Darwin', 'Charles Darwin proposed evolution by natural selection.', 'He studied finches on the Galapagos Islands.'],
        ['What causes the variation that natural selection acts on?', 'different alleles;genetic variation;mutation;random fertilisation', 'Genetic variation comes from different alleles produced by mutation and shuffled by meiosis and random fertilisation.', 'Think about what makes individuals in a population different.'],
        ['What happens to individuals that are better adapted to their environment?', 'they survive and reproduce more;they survive and pass on advantageous alleles;they are more likely to survive and reproduce', 'Well-adapted individuals survive and reproduce more, passing on advantageous alleles to their offspring.', 'Think about survival and reproduction.'],
        ['What name is given to an environmental factor that affects survival and reproduction?', 'selection pressure;selective pressure', 'A selection pressure such as predation, disease or food supply affects which individuals survive.', 'Predators and food supply are examples.']
      ],
      calcs: [
        ['A population of 500 beetles has 10% green beetles. After natural selection, the proportion of green beetles rises to 40%. How many green beetles are in a population of 500 after selection?', 200, 'beetles', 0.1, '200', 'Number = 40% of 500 = 0.40 x 500 = 200 green beetles.', 'Change 40% to 0.40 and multiply by the population size.'],
        ['A population of 2,000 peppered moths is 80% light-coloured before pollution. After pollution, only 30% are light-coloured. How many light-coloured moths are there after pollution?', 600, 'moths', 0.1, '600', 'Number = 30% of 2,000 = 0.30 x 2,000 = 600 light-coloured moths.', 'Change 30% to 0.30 and multiply by 2,000.']
      ],
      choice: ['Which sequence correctly describes natural selection?', ['Variation exists; some individuals survive better; survivors reproduce; advantageous alleles become more common.', 'The environment causes a mutation so organisms can adapt; all offspring inherit it; the allele becomes common.', 'All individuals are identical; predators remove the weak; the survivors change their genes.', 'Organisms decide to change; they pass the new characteristic to their offspring; the population evolves.'], 0, 'Natural selection starts with random variation. Individuals with advantageous alleles survive and reproduce more, so those alleles increase in frequency over generations. Mutations are not directed by the environment.', 'Variation comes first, then selection, then reproduction of survivors.'],
      written: ['Explain how natural selection can lead to evolution in a population. Use one named example. (5 marks)', [
        ['individuals show genetic variation or different alleles', ['genetic variation', 'different alleles', 'variation']],
        ['more offspring are produced than can survive', ['more offspring', 'competition', 'not all survive']],
        ['individuals with advantageous characteristics survive and reproduce more', ['advantageous', 'survive and reproduce', 'better adapted']],
        ['they pass on the advantageous alleles to their offspring', ['pass on', 'alleles', 'offspring']],
        ['the frequency of the advantageous allele increases over generations', ['frequency', 'increases over generations', 'more common']],
        ['example such as peppered moths or antibiotic resistance', ['peppered moths', 'antibiotic resistance', 'finches']],
        ['the environment acts as a selection pressure', ['selection pressure', 'environment']]
      ], 5, 'Natural selection starts with genetic variation in a population because individuals have different alleles. More offspring are produced than can survive, so there is competition for resources. Individuals with advantageous characteristics are better adapted and more likely to survive and reproduce. They pass on their advantageous alleles to their offspring, so the frequency of those alleles increases over many generations. For example, after pollution dark peppered moths were better camouflaged on dark tree trunks, so they survived more and the dark allele became more common.', 'State the steps in order, then link them to the named example.', 'Variation, selection, reproduction, inherited alleles become more frequent.'],
      recap: 'Natural selection is the process where heritable variation plus selection pressure means better-adapted individuals survive and reproduce more, so advantageous alleles increase in frequency over generations.'
    },
    {
      id: 'antibiotic-resistance', sec: 'inheritance', sp: ['3.39'], diff: 'core',
      title: 'Antibiotic resistance and MRSA',
      summary: 'Explain how antibiotic resistance develops by natural selection and how misuse of antibiotics and poor infection control make it worse.',
      teach: 'Antibiotics are medicines that kill bacteria or stop them growing. They do not kill viruses, so they are useless against colds and flu. Antibiotic resistance develops by natural selection. A random mutation in a bacterium can give it resistance to an antibiotic. When the antibiotic is used, non-resistant bacteria are killed while resistant bacteria survive and reproduce, passing on the resistance allele. Over time the population becomes resistant. This process is sped up by misusing antibiotics: taking them for viral infections, not finishing a prescribed course, using them too often in farming, or using them when not needed. Resistant bacteria can spread between people in hospitals and the community. MRSA is methicillin-resistant Staphylococcus aureus, a bacterium resistant to several common antibiotics. It causes serious infections and is especially dangerous for patients with weakened immune systems. To reduce resistance, doctors prescribe antibiotics only when needed, patients finish the full course, and hospitals use strict hygiene such as hand washing and cleaning equipment.',
      examples: [
        'A patient takes an antibiotic for a bacterial infection. Step 1 most bacteria are killed. Step 2 a few bacteria with a random resistance mutation survive. Step 3 they reproduce and pass on the resistance allele, so the next infection is harder to treat.',
        'A patient stops taking antibiotics early because they feel better. Step 1 some bacteria are still alive, including the more resistant ones. Step 2 these survivors reproduce. Step 3 the resistant population rebounds, and the infection may return and be harder to treat. Completing the course reduces this risk.',
        'MRSA spreads in a hospital ward. Step 1 MRSA bacteria are resistant to methicillin and several other antibiotics. Step 2 they can survive on hands, surfaces and equipment. Step 3 staff must wash hands, wear protective clothing and clean equipment to stop transmission to vulnerable patients.'
      ],
      terms: [
        ['antibiotic', 'A medicine that kills bacteria or stops their growth, but has no effect on viruses.', 'antibiotics'],
        ['antibiotic resistance', 'When bacteria survive and grow in the presence of an antibiotic that would normally kill them.', 'resistance'],
        ['MRSA', 'Methicillin-resistant Staphylococcus aureus, a bacterium resistant to several common antibiotics.', ''],
        ['septic', 'Relating to infection of the blood or tissues by bacteria.', 'sepsis']
      ],
      facts: [
        ['Do antibiotics work against viruses?', 'no;no they do not', 'Antibiotics act on bacteria and do not kill viruses, so they do not treat colds or flu.', 'Antibiotics target bacterial cells, not viruses.'],
        ['How does antibiotic resistance develop?', 'random mutation followed by natural selection;mutation and natural selection;natural selection', 'A random mutation gives resistance, and when the antibiotic is present those bacteria survive and reproduce, increasing the resistant population.', 'It is natural selection acting on random mutation.'],
        ['What does MRSA stand for?', 'methicillin-resistant Staphylococcus aureus;methicillin resistant staphylococcus aureus', 'MRSA is methicillin-resistant Staphylococcus aureus, a resistant bacterium often found in hospitals.', 'Methicillin is a type of antibiotic.'],
        ['What should a patient do to help prevent antibiotic resistance?', 'finish the full prescribed course;complete the course;take antibiotics only when prescribed', 'Patients should take antibiotics only when prescribed and finish the full course, even if they feel better.', 'Stopping early leaves resistant survivors.']
      ],
      calcs: [
        ['A patient is prescribed antibiotics for 7 days at 2 tablets per day. How many tablets are needed in total?', 14, 'tablets', 0.01, '14', 'Total tablets = 7 x 2 = 14 tablets.', 'Multiply the number of days by the tablets per day.'],
        ['A bacterial population of 10,000 has 0.5% resistant bacteria before treatment. How many resistant bacteria are present?', 50, 'bacteria', 0.1, '50', 'Number = 0.5% of 10,000 = 0.005 x 10,000 = 50 bacteria.', 'Change 0.5% to 0.005 and multiply by 10,000.']
      ],
      choice: ['Why does finishing a full course of antibiotics help reduce antibiotic resistance?', ['It kills the remaining less-resistant bacteria before they can reproduce and pass on resistance.', 'It makes the patient s immune system produce more antibiotics.', 'It causes bacteria to mutate faster so they become harmless.', 'It works against viruses as well as bacteria.'], 0, 'Stopping early leaves surviving bacteria, especially those with some resistance, to reproduce. Finishing the course kills more of them and reduces the chance of a resistant population surviving.', 'Think about leaving survivors behind.'],
      written: ['Explain how antibiotic resistance develops in bacteria and describe two ways to reduce its spread. (5 marks)', [
        ['a random mutation gives a bacterium resistance to an antibiotic', ['random mutation', 'resistance']],
        ['the antibiotic kills non-resistant bacteria', ['kills non-resistant', 'non-resistant bacteria die', 'susceptible bacteria']],
        ['resistant bacteria survive and reproduce', ['resistant bacteria survive', 'survive and reproduce']],
        ['they pass on the resistance allele to offspring', ['pass on', 'resistance allele', 'offspring']],
        ['the frequency of resistance increases in the population', ['frequency', 'becomes more common', 'increases']],
        ['finish the full course of antibiotics and use them only when needed', ['full course', 'only when needed', 'finish the course']],
        ['good hygiene such as hand washing and cleaning equipment in hospitals', ['hand washing', 'hygiene', 'clean equipment', 'cleaning']],
        ['isolate infected patients or avoid overuse in farming', ['isolate', 'farming', 'overuse']]
      ], 5, 'A random mutation can give a bacterium resistance to an antibiotic. When the antibiotic is used, it kills non-resistant bacteria while resistant bacteria survive and reproduce. They pass on the resistance allele to their offspring, so the frequency of resistance increases in the population. Antibiotic resistance can be reduced by using antibiotics only when needed and finishing the full prescribed course, and by good hospital hygiene such as hand washing, cleaning equipment and isolating infected patients.', 'Describe mutation, selection, survival, reproduction and inheritance, then give two practical control measures.', 'Random mutation, antibiotic selects survivors, resistant bacteria reproduce; full course and hygiene.'],
      recap: 'Antibiotic resistance arises by random mutation and natural selection; misusing antibiotics speeds it up, so use antibiotics only when needed, finish the course and keep good hygiene.'
    }
  ];
});
