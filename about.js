document.addEventListener('DOMContentLoaded', function() {
  
    const teamMembers = document.querySelectorAll('.team-member');  
    
    teamMembers.forEach(teamMember => {
        
        teamMember.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });      
        
        teamMember.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.transition = 'transform 0.3s ease';
        });
    });
  });
