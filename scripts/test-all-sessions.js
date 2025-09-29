const db = require('../lib/localDb')

// Test data untuk semua sesi
const testData = {
  siswa: {
    nama: 'Test Student',
    kelas: 'X-A',
    email: 'test@example.com'
  },
  jawaban: {
    'Sesi 1': {
      'Ice Breaking': 'Saya adalah siswa yang percaya diri dan positif',
      'Sharing Ekspektasi': 'Saya berharap bisa belajar mencegah bullying',
      'Pre-Test': 'Saya sudah tahu sedikit tentang bullying'
    },
    'Sesi 2': {
      'Definisi Bullying': 'Bullying adalah perilaku agresif yang berulang',
      'Jenis-jenis Bullying': 'Ada bullying fisik, verbal, dan cyber',
      'Dampak Bullying': 'Bullying bisa menyebabkan trauma dan depresi'
    },
    'Sesi 3': {
      'Strategi Komunikasi': 'Saya akan berbicara dengan tegas dan jelas',
      'Role Play': 'Saya sudah berlatih menghadapi situasi bullying',
      'Membangun Kepercayaan Diri': 'Saya akan selalu percaya pada kemampuan diri'
    },
    'Sesi 4': {
      'Ciri-ciri Teman Sejati': 'Teman sejati adalah yang mendukung dan tidak menghakimi',
      'Membangun Persahabatan': 'Saya akan membangun persahabatan yang sehat',
      'Mendukung Teman': 'Saya akan selalu mendukung teman yang mengalami masalah'
    },
    'Sesi 5': {
      'Teknik Relaksasi': 'Saya akan melakukan pernapasan dalam saat stress',
      'Mengelola Emosi': 'Saya akan mengidentifikasi dan mengelola emosi dengan baik',
      'Positive Self-Talk': 'Saya akan selalu berbicara positif pada diri sendiri'
    },
    'Sesi 6': {
      'Strategi Pencegahan': 'Saya akan mencegah bullying dengan menjadi role model',
      'Intervensi Bystander': 'Saya akan membantu menghentikan bullying saat melihatnya',
      'Membangun Budaya Positif': 'Saya akan menciptakan lingkungan yang aman dan positif'
    },
    'Sesi 7': {
      'Cerita Inspiratif': 'Saya terinspirasi oleh cerita orang yang berhasil mengatasi bullying',
      'Refleksi Diri': 'Saya sudah belajar banyak tentang mencegah bullying',
      'Sharing Pengalaman': 'Saya akan berbagi pengalaman dengan teman-teman'
    },
    'Sesi 8': {
      'Post-Test': 'Sekarang saya lebih memahami tentang bullying dan cara mencegahnya',
      'Refleksi Program': 'Program ini sangat bermanfaat untuk saya',
      'Komitmen Masa Depan': 'Saya berkomitmen untuk mencegah bullying di masa depan'
    }
  }
}

async function testAllSessions() {
  try {
    console.log('🧪 Testing all sessions with sample data...')
    
    // Create test student
    const siswa = db.siswa.create(testData.siswa)
    console.log(`✅ Created test student: ${siswa.nama}`)
    
    // Get all sessions
    const sessions = db.sesi.getAll()
    console.log(`📚 Found ${sessions.length} sessions`)
    
    // Create answers for each session
    for (const session of sessions) {
      console.log(`\n📝 Processing ${session.nama_sesi}...`)
      
      // Get activities for this session
      const activities = db.kegiatan.getBySesiId(session.id)
      console.log(`  Found ${activities.length} activities`)
      
      // Create answers for each activity
      for (const activity of activities) {
        // Find matching answer in test data
        const sessionKey = session.nama_sesi.split(':')[0].trim()
        const activityAnswers = testData.jawaban[sessionKey]
        
        if (activityAnswers && activityAnswers[activity.nama_kegiatan]) {
          const jawaban = db.jawaban.create({
            siswa_id: siswa.id,
            kegiatan_id: activity.id,
            jawaban: activityAnswers[activity.nama_kegiatan]
          })
          console.log(`    ✅ Created answer for: ${activity.nama_kegiatan}`)
        } else {
          console.log(`    ⚠️  No test data for: ${activity.nama_kegiatan}`)
        }
      }
    }
    
    console.log('\n🎉 Test data created successfully!')
    console.log('📊 Summary:')
    console.log(`- Students: ${db.siswa.getAll().length}`)
    console.log(`- Sessions: ${db.sesi.getAll().length}`)
    console.log(`- Activities: ${db.kegiatan.getAll().length}`)
    console.log(`- Answers: ${db.jawaban.getAll().length}`)
    
  } catch (error) {
    console.error('❌ Error creating test data:', error)
  }
}

testAllSessions()


